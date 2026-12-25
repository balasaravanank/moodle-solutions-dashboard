# Java Modules

A browsable set of Java solutions with an in-browser playground, plus the Chrome extension that extracts them from Moodle.

For educational purposes only: try each question yourself, then compare.

```
index.html              landing page
modules-05-10.html      dashboard page
modules-11-15.html      dashboard page
assets/                 design tokens, page scripts and styles, quiz data, icons
images/                 question diagrams used by assets/quiz-data.js
playground/             Java runner used when there is no local server
serve.py                local server; compiles and runs Java with your JDK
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

## Design system

The tokens are the custom properties in `assets/tokens.css`. Use them instead of raw colours. Blue means interactive or selected; green means done or passed. `extension/popup.css` holds a copy because an extension cannot load files from outside its folder.
