import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.io.PrintWriter;
import java.io.StringWriter;
import java.lang.reflect.InvocationTargetException;
import java.lang.reflect.Method;
import java.net.URL;
import java.net.URLClassLoader;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import javax.tools.Diagnostic;
import javax.tools.DiagnosticCollector;
import javax.tools.JavaCompiler;
import javax.tools.JavaFileObject;
import javax.tools.StandardJavaFileManager;
import javax.tools.ToolProvider;

public class PlaygroundRunner {
    private static int runSeq = 0;
    private static final Pattern PUBLIC_CLASS =
            Pattern.compile("\\bpublic\\s+(?:final\\s+|abstract\\s+)?class\\s+([A-Za-z_][A-Za-z0-9_]*)");
    private static final Pattern ANY_CLASS =
            Pattern.compile("\\bclass\\s+([A-Za-z_][A-Za-z0-9_]*)");

    public static String compileAndRun(String source, String stdin) {
        try {
            return doRun(source == null ? "" : source, stdin == null ? "" : stdin);
        } catch (Throwable error) {
            return payload(false, "run", "", stackTrace(error), false);
        }
    }

    private static String doRun(String source, String stdin) throws Exception {
        if (source.trim().isEmpty()) {
            return payload(false, "compile", "", "Write some code before running.", false);
        }

        String className = publicClassName(source);
        Path dir = Paths.get("/files/playground/run-" + (++runSeq));
        Files.createDirectories(dir);
        Path sourcePath = dir.resolve(className + ".java");
        Files.write(sourcePath, source.getBytes(StandardCharsets.UTF_8));

        JavaCompiler compiler = ToolProvider.getSystemJavaCompiler();
        if (compiler == null) {
            return payload(false, "compile", "", "The in-browser Java compiler is not available.", false);
        }

        DiagnosticCollector<JavaFileObject> diagnostics = new DiagnosticCollector<JavaFileObject>();
        StandardJavaFileManager fileManager =
                compiler.getStandardFileManager(diagnostics, null, StandardCharsets.UTF_8);
        try {
            Iterable<? extends JavaFileObject> units =
                    fileManager.getJavaFileObjects(sourcePath.toFile());
            List<String> options = Arrays.asList("-d", dir.toString(), "-encoding", "UTF-8");
            Boolean compiled = compiler.getTask(null, fileManager, diagnostics, options, null, units).call();
            if (compiled == null || !compiled.booleanValue()) {
                return payload(false, "compile", "", formatDiagnostics(diagnostics), false);
            }
        } finally {
            fileManager.close();
        }

        URLClassLoader loader = new URLClassLoader(
                new URL[] {dir.toUri().toURL()},
                PlaygroundRunner.class.getClassLoader().getParent());
        ByteArrayOutputStream stdoutBuf = new ByteArrayOutputStream();
        ByteArrayOutputStream stderrBuf = new ByteArrayOutputStream();
        PrintStream stdoutPs = new PrintStream(stdoutBuf, true, StandardCharsets.UTF_8);
        PrintStream stderrPs = new PrintStream(stderrBuf, true, StandardCharsets.UTF_8);
        java.io.InputStream oldIn = System.in;
        PrintStream oldOut = System.out;
        PrintStream oldErr = System.err;
        boolean ok = true;
        String extraErr = "";
        try {
            Class<?> cls = Class.forName(className, true, loader);
            Method main = cls.getMethod("main", String[].class);
            System.setIn(new ByteArrayInputStream(stdin.getBytes(StandardCharsets.UTF_8)));
            System.setOut(stdoutPs);
            System.setErr(stderrPs);
            main.invoke(null, new Object[] {new String[0]});
        } catch (InvocationTargetException error) {
            ok = false;
            Throwable cause = error.getCause() == null ? error : error.getCause();
            extraErr = stackTrace(cause);
        } catch (Throwable error) {
            ok = false;
            extraErr = stackTrace(error);
        } finally {
            System.setOut(oldOut);
            System.setErr(oldErr);
            System.setIn(oldIn);
            stdoutPs.flush();
            stderrPs.flush();
            try {
                loader.close();
            } catch (Exception ignored) {
            }
        }

        String stdout = new String(stdoutBuf.toByteArray(), StandardCharsets.UTF_8);
        String stderr = new String(stderrBuf.toByteArray(), StandardCharsets.UTF_8) + extraErr;
        return payload(ok, "run", stdout, stderr, false);
    }

    private static String publicClassName(String code) {
        Matcher publicMatch = PUBLIC_CLASS.matcher(code);
        if (publicMatch.find()) {
            return publicMatch.group(1);
        }
        Matcher anyMatch = ANY_CLASS.matcher(code);
        if (anyMatch.find()) {
            return anyMatch.group(1);
        }
        return "Main";
    }

    private static String formatDiagnostics(DiagnosticCollector<JavaFileObject> diagnostics) {
        List<String> lines = new ArrayList<String>();
        for (Diagnostic<? extends JavaFileObject> diagnostic : diagnostics.getDiagnostics()) {
            StringBuilder line = new StringBuilder();
            if (diagnostic.getSource() != null) {
                String name = diagnostic.getSource().getName();
                int slash = Math.max(name.lastIndexOf('/'), name.lastIndexOf('\\'));
                line.append(slash >= 0 ? name.substring(slash + 1) : name);
            }
            if (diagnostic.getLineNumber() != Diagnostic.NOPOS) {
                line.append(':').append(diagnostic.getLineNumber());
            }
            if (line.length() > 0) {
                line.append(": ");
            }
            line.append(diagnostic.getKind()).append(": ").append(diagnostic.getMessage(null));
            lines.add(line.toString());
        }
        if (lines.isEmpty()) {
            return "Compilation failed.";
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < lines.size(); i++) {
            if (i > 0) {
                out.append('\n');
            }
            out.append(lines.get(i));
        }
        return out.toString();
    }

    private static String stackTrace(Throwable error) {
        StringWriter writer = new StringWriter();
        error.printStackTrace(new PrintWriter(writer));
        return writer.toString();
    }

    private static String payload(boolean ok, String stage, String stdout, String stderr, boolean timedOut) {
        return "{\"ok\":"
                + ok
                + ",\"stage\":\""
                + stage
                + "\",\"stdout\":\""
                + escapeJson(stdout)
                + "\",\"stderr\":\""
                + escapeJson(stderr)
                + "\",\"timedOut\":"
                + timedOut
                + "}";
    }

    private static String escapeJson(String value) {
        if (value == null) {
            return "";
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < value.length(); i++) {
            char ch = value.charAt(i);
            switch (ch) {
                case '"':
                    out.append("\\\"");
                    break;
                case '\\':
                    out.append("\\\\");
                    break;
                case '\b':
                    out.append("\\b");
                    break;
                case '\f':
                    out.append("\\f");
                    break;
                case '\n':
                    out.append("\\n");
                    break;
                case '\r':
                    out.append("\\r");
                    break;
                case '\t':
                    out.append("\\t");
                    break;
                default:
                    if (ch < 0x20) {
                        out.append(String.format("\\u%04x", (int) ch));
                    } else {
                        out.append(ch);
                    }
            }
        }
        return out.toString();
    }
}
