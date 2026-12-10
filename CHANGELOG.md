# Changelog

Changes in this repository after [usewaypoint/email-builder-js](https://github.com/usewaypoint/email-builder-js) at `ce3e610`. The newest version is first.

## 0.0.1 — 2026-12-10

Published as [`@manelcaro/email-builder-js`](https://www.npmjs.com/package/@manelcaro/email-builder-js).

### Changed

- One npm package replaces the separate block packages and `document-core`. The reader, the built-in blocks, and the document helpers are exported from `@manelcaro/email-builder-js`.
- Peer dependency `zod` is `^4` in the published package and in every block.
- The development toolchain is ESLint 10, Vite 6.4.6, and tsup 9.

### Fixed

- Button and image links reject `javascript:`, `data:`, and `vbscript:` URLs.
- The message body margin is zero, so an archived message has no gap from the browser.
- The backdrop color is painted on the body, so the message fills the window.
- An image with no width receives a width attribute, so Gmail on iOS shows it.
