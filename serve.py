from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
import re
import shutil
import subprocess
import tempfile
from urllib.parse import urlparse

ROOT = os.path.dirname(os.path.abspath(__file__))
HOST = "127.0.0.1"
PORT = 8765
MAX_CODE_BYTES = 80_000
MAX_STDIN_BYTES = 20_000
COMPILE_TIMEOUT = 12
RUN_TIMEOUT = 4


def json_bytes(payload, status=200):
    body = json.dumps(payload).encode("utf-8")
    return status, body


def public_class_name(code):
    match = re.search(
        r"\bpublic\s+(?:final\s+|abstract\s+)?class\s+([A-Za-z_][A-Za-z0-9_]*)",
        code,
    )
    if match:
        return match.group(1)
    match = re.search(r"\bclass\s+([A-Za-z_][A-Za-z0-9_]*)", code)
    if match:
        return match.group(1)
    return "Main"


def run_java(code, stdin_text):
    workdir = tempfile.mkdtemp(prefix="moodle-playground-")
    try:
        class_name = public_class_name(code)
        source_path = os.path.join(workdir, class_name + ".java")
        with open(source_path, "w", encoding="utf-8", newline="\n") as handle:
            handle.write(code)
        compile_proc = subprocess.run(
            ["javac", "-encoding", "UTF-8", source_path],
            cwd=workdir,
            capture_output=True,
            timeout=COMPILE_TIMEOUT,
        )
        if compile_proc.returncode != 0:
            return {
                "ok": False,
                "stage": "compile",
                "stdout": compile_proc.stdout.decode("utf-8", "replace"),
                "stderr": compile_proc.stderr.decode("utf-8", "replace"),
                "timedOut": False,
            }
        run_proc = subprocess.Popen(
            ["java", "-cp", workdir, class_name],
            cwd=workdir,
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
        )
        try:
            stdout, stderr = run_proc.communicate(
                stdin_text.encode("utf-8"),
                timeout=RUN_TIMEOUT,
            )
        except subprocess.TimeoutExpired:
            run_proc.kill()
            stdout, stderr = run_proc.communicate()
            return {
                "ok": False,
                "stage": "run",
                "stdout": stdout.decode("utf-8", "replace"),
                "stderr": "The program ran too long and was stopped.",
                "timedOut": True,
            }
        return {
            "ok": run_proc.returncode == 0,
            "stage": "run",
            "stdout": stdout.decode("utf-8", "replace"),
            "stderr": stderr.decode("utf-8", "replace"),
            "timedOut": False,
            "exitCode": run_proc.returncode,
        }
    except subprocess.TimeoutExpired:
        return {
            "ok": False,
            "stage": "compile",
            "stdout": "",
            "stderr": "Compilation took too long and was stopped.",
            "timedOut": True,
        }
    except FileNotFoundError:
        return {
            "ok": False,
            "stage": "compile",
            "stdout": "",
            "stderr": "Java was not found on this machine.",
            "timedOut": False,
        }
    finally:
        shutil.rmtree(workdir, ignore_errors=True)


class PlaygroundHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path != "/api/run":
            self.send_error(404, "Not found")
            return
        length = int(self.headers.get("Content-Length") or 0)
        if length <= 0 or length > MAX_CODE_BYTES + MAX_STDIN_BYTES + 2000:
            status, body = json_bytes({"ok": False, "stderr": "Request is too large."}, 400)
            self._send_json(status, body)
            return
        raw = self.rfile.read(length)
        try:
            payload = json.loads(raw.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            status, body = json_bytes({"ok": False, "stderr": "Invalid JSON."}, 400)
            self._send_json(status, body)
            return
        code = str(payload.get("code") or "")
        stdin_text = str(payload.get("stdin") or "")
        if not code.strip():
            status, body = json_bytes(
                {"ok": False, "stage": "compile", "stderr": "Write some code before running."},
                400,
            )
            self._send_json(status, body)
            return
        if len(code.encode("utf-8")) > MAX_CODE_BYTES or len(stdin_text.encode("utf-8")) > MAX_STDIN_BYTES:
            status, body = json_bytes({"ok": False, "stderr": "Code or input is too large."}, 400)
            self._send_json(status, body)
            return
        result = run_java(code, stdin_text)
        status, body = json_bytes(result, 200)
        self._send_json(status, body)

    def _send_json(self, status, body):
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, format, *args):
        if self.path.startswith("/api/run"):
            super().log_message(format, *args)


def main():
    os.chdir(ROOT)
    server = ThreadingHTTPServer((HOST, PORT), PlaygroundHandler)
    print("Serving dashboard with playground at http://%s:%s" % (HOST, PORT), flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()
