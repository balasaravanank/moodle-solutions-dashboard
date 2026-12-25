# Java Modules

A browsable set of Java solutions with an in-browser playground, plus the Chrome extension that extracts them from Moodle.

For educational purposes only: try each question yourself, then compare.

```
index.html              landing page
modules-05-10.html      dashboard page
modules-11-15.html      dashboard page
assets/                 design tokens, page scripts and styles, quiz data, icons
images/                 question diagrams used by assets/quiz-data.js
playground/java/        Java compiler that runs in the browser (see below)
playground/             older Java runner for browsers the compiler does not support
serve.py                local server
extension/              Chrome extension (load this folder unpacked)
Moodle_Extracted_solutions.html  copy of modules-05-10.html, kept for old links
mock_moodle/            fake Moodle pages for testing the extension
solutions/java/         extracted notes, one file per module
solutions/aoa/          extracted notes for the module 11–15 attempts
```

## Run it

```
python serve.py             # dashboard at http://127.0.0.1:8765
node mock_moodle/server.js  # extension tests at http://localhost:8085/test_runner.html
```

## Running Java in the browser

`playground/java/` is [`@live-codes/java-wasm`](https://github.com/live-codes/java) 0.1.0, unmodified: OpenJDK's `javac` and TeaVM compiled to WebAssembly. Nothing is sent to a server. It loads when someone opens "Edit and run". Licences are in that folder.

It needs a browser with WebAssembly GC. A few Java features differ from a real JDK: out-of-range array indexes and stack overflows stop the program instead of being catchable, and some less common library classes are missing.

## Design system

The tokens are the custom properties in `assets/tokens.css`. Use them instead of raw colours. Blue means interactive or selected; green means done or passed. `extension/popup.css` holds a copy because an extension cannot load files from outside its folder.
