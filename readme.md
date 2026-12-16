# Casing.run

[Casing.run](https://casing.run) converts text as you type. Conversion runs in your browser and works offline after the first visit.

Enter `hello world` to see all 11 formats:

- **camelCase** – `helloWorld`
- **PascalCase** – `HelloWorld`
- **snake_case** – `hello_world`
- **CONSTANT_CASE** – `HELLO_WORLD`
- **kebab-case** – `hello-world`
- **Train-Case** – `Hello-World`
- **COBOL-CASE** – `HELLO-WORLD`
- **lower case** – `hello world`
- **Sentence case** – `Hello world`
- **Title Case** – `Hello World`
- **UPPER CASE** – `HELLO WORLD`

You can mix separators, camelCase and acronyms in the same input: `read_HTTPStatus` becomes `read-http-status` in kebab-case. Digits stay with their word.

## Development

```bash
bun install --frozen-lockfile
bun run dev       # start the Vite dev server
bun run check     # run lint, unit tests and production browser tests
bun run lint      # TypeScript, Knip, ESLint and Stylelint
bun run test      # casing tests
bun run test-live # production build and online/offline browser tests
bun run build     # build the Pages deployment in dist/
bun run preview   # serve dist/ locally
```

The browser tests use the installed version of Chrome by default. Set `CHROME_PATH` for another Chromium executable. They also check online and offline conversion in Firefox when `firefox` is on `PATH` or `FIREFOX_PATH` points to its executable.
