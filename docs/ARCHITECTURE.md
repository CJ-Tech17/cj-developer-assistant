# System Architecture

## 1. Overview

CJ Developer Assistant is a modular Node.js application that provides local code analysis and JavaScript error investigation through an HTTP API and browser interface.

Sentry provides application monitoring, request tracing and exception reporting.

## 2. Application Architecture

Browser Interface
       |
       v
Node.js HTTP Server
       |
       +------ Static File Serving
       |
       +------ Request Validation
       |
       v
Assistant Request Handler
       |
       +------ Code Analysis
       |
       +------ Error Analysis
       |
       v
JSON Response
       |
       v
Browser Interface

Sentry instrumentation monitors HTTP requests and custom assistant operations. Unexpected exceptions are explicitly reported.

## 3. Request Flow

1. The browser sends a request to the Node.js server.
2. The server validates the request and parses its JSON body.
3. The assistant handler identifies the requested action.
4. The appropriate local analysis tool processes the input.
5. The server returns a JSON response.
6. Sentry records relevant request and operation traces.

## 4. Available API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Serves the application interface |
| GET | `/style.css` | Serves application styles |
| GET | `/app.js` | Serves browser functionality |
| GET | `/api/health` | Returns application health information |
| POST | `/api/assistant` | Processes assistant requests |

## 5. Developer Tools

### Code Analysis

File: `src/tools/code-analysis.js`

Currently identifies:
- Trailing whitespace.
- TODO and FIXME markers.

Also returns basic code statistics.

### Error Analysis

File: `src/tools/error-analyzer.js`

Recognises selected JavaScript error patterns, including:
- ReferenceError.
- Null or undefined property access.
- Not-a-function errors.
- Unexpected-token syntax errors.
- Missing module errors.

Provides explanations and suggestions for recognised patterns.

These are local rule-based tools, not AI model calls or full JavaScript syntax validation.

## 6. Sentry Integration

File: `src/instrument.js`

The Sentry Node.js SDK is initialised using the configured `SENTRY_DSN`.

Monitoring includes:

- Automatic HTTP server tracing.
- Custom spans for assistant operations.
- Exception reporting through `Sentry.captureException()`.
- Trace and span status information.
- Development environment identification.

### Custom Assistant Spans

- `assistant.handle_request`
- `assistant.analyze_code`
- `assistant.analyze_error`

Unexpected exceptions in assistant request handling are explicitly reported to Sentry.

## 7. Project Directory Structure

```text
cj-developer-assistant/
├── docs/
│   ├── ARCHITECTURE.md
│   ├── PROJECT_PLAN.md
│   └── SENTRY_FINDINGS.md
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── src/
│   ├── agent/
│   │   └── assistant.js
│   ├── tools/
│   │   ├── code-analysis.js
│   │   └── error-analyzer.js
│   ├── instrument.js
│   └── server.js
├── tests/
│   └── assistant.test.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
