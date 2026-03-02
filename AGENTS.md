# AGENTS.md

## Cursor Cloud specific instructions

### Project overview

This is a zero-dependency static website ("Website Clone Wizard") built with vanilla HTML, CSS, and JavaScript. There is no build system, package manager, linter, test framework, or backend.

### Serving the site locally

The HTML file (`Website Clone Wizard.html`) references assets via `./Website Clone Wizard_files/` paths (a browser "Save Page As" artifact). A symlink `Website Clone Wizard_files -> .` must exist in the repo root for asset paths to resolve. The update script creates this symlink automatically.

To serve the site:

```sh
python3 -m http.server 8080
```

Then open `http://localhost:8080/Website%20Clone%20Wizard.html` in a browser.

### Lint / Test / Build

There are no lint, test, or build tools configured for this project. The site is purely static files.
