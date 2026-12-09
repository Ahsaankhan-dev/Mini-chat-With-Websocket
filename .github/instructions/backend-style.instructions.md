---
description: "Use when creating or editing backend Node.js code in backend/. Follow the project's established JavaScript, controller, service, validation, and response-helper conventions."
applyTo: "backend/**/*.js"
---

# Backend coding style

- Write JavaScript as ES modules with `import` and `export`; `backend/package.json` uses `"type": "module"`. Include `.js` extensions on relative imports.
- Prefer `const`, arrow functions, and `async`/`await`. Keep functions small, use straightforward control flow, and follow the formatting of the file being edited rather than reformatting unrelated code.
- Follow the existing feature layers: routes wire controllers, controllers handle HTTP/cookies and call services, services own business logic, validators validate input, DTOs shape output, and `lib/` holds reusable utilities.
- Existing controller/service modules use factory functions with default exports (for example `AuthController()` and `UserService()`). Preserve the convention of the surrounding module.
- Use `STATUS_CODES`, `buildresponse`, and `builderror` from `backend/src/lib/http-response.js` for HTTP responses. The helper names are lowercase exactly as written. Pair `res.status(code)` with the matching status constant and response helper; pass caught errors as the debug argument so details appear only in development.
- Keep HTTP response construction in controllers or shared helpers, not duplicated in route handlers. Preserve existing response message and data shapes unless the task requires changing them.
- Use optional chaining for optional request properties, and handle async failures with `try`/`catch` at request boundaries. Do not expose debug details outside development.
- Keep comments sparse; when a non-obvious comment is needed, use a short Roman Urdu explanation as requested by the project owner.
- Verify import paths against the actual filesystem and filename casing before adding imports. The current backend has singular/plural directory mismatches in some imports (such as `model`/`models`, `middleware`/`middlewares`, and `validation`/`validations`); do not reproduce a mismatch.
- Before finishing, run `node --check` on changed backend JavaScript files and the smallest relevant project check. Do not modify frontend files for backend-only work.
