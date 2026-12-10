# CJ Developer Assistant

**CJ Developer Assistant** is a JavaScript-based developer tool that helps programmers investigate common JavaScript errors and analyse code snippets.

Built by **Joshua Onofe (CJ-Tech17)**.

## Features

- Code analysis for trailing whitespace and TODO/FIXME markers.
- JavaScript error recognition and explanations.
- Practical suggestions for recognised errors.
- HTTP API for assistant requests.
- Input validation and error handling.
- Sentry error monitoring and distributed tracing.
- Automated tests for core assistant functionality.

## Technology Stack

- JavaScript (ES Modules)
- Node.js
- HTML and CSS
- Git and GitHub
- Sentry Node.js SDK

## Monitoring with Sentry

Sentry is integrated into the application to monitor server activity and application behaviour.

The integration includes:

- HTTP request tracing.
- Custom spans for assistant operations.
- Exception reporting with `Sentry.captureException()`.
- Error and trace status monitoring.
- Development environment tracking.

Testing confirmed that successful assistant operations generate traces, rejected requests are recorded, and unexpected exceptions can be captured as Sentry Issues.

Sentry reporting requires a configured `SENTRY_DSN` in the local environment.

## Project Status

The local application foundation, code-analysis tools, error-analysis tools, HTTP API, automated tests, and Sentry instrumentation are implemented.

AI-provider integration has not yet been implemented. The current analysis tools use local rule-based logic rather than an AI model.

## Running the Project

Install dependencies:

    npm install

Start the application:

    npm start

The application runs on port `3000` by default.

## Running Tests

    npm test

## Developer

**Joshua Onofe (CJ-Tech17)**

GitHub: https://github.com/CJ-Tech17
