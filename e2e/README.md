# Website acceptance tests

The public frontend defaults to `http://localhost:5173` and the API to `http://localhost:4000`. The server can bind to `0.0.0.0:4000`, but clients connect to localhost. Override the origins with `E2E_FRONTEND_URL` and `E2E_API_URL`. Configure the frontend's own API origin and backend CORS separately so the browser can reach that backend. The staff UI runs on port 5174 when started.

## Run when ready

With the frontend and backend already running and the development database seeded:

```powershell
cd e2e
npm install
npx playwright install chromium
npm test
```

This package is separate from the existing Vitest suites. Browser checks use the sitemap XML as their route inventory. They cover page rendering and theme state, plus selected real interactions. API checks cover public responses and rejected unauthenticated or invalid requests. The careers check observes the actual browser-to-API request. No installation or test execution was performed during authoring.


For TDD, add an assertion for the desired behavior, confirm that it fails for the expected product reason, apply the fix, and rerun it. If the behavior already exists, this suite is regression coverage. The [manual checklist](MANUAL.md) covers flows that need seeded staff accounts, provider sandboxes, browser visuals, or human judgment.
