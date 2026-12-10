import test from "node:test";
import assert from "node:assert/strict";
import { handleRequest } from "../src/agent/assistant.js";

test("rejects invalid assistant requests", async () => {
  const result = await handleRequest(null);

  assert.equal(result.success, false);
  assert.equal(result.error, "Invalid assistant request.");
});

test("analyses valid JavaScript code", async () => {
  const result = await handleRequest({
    action: "analyze_code",
    code: 'const name = "Joshua";\nconsole.log(name);'
  });

  assert.equal(result.success, true);
  assert.equal(result.action, "analyze_code");
  assert.equal(result.result.findings.length, 0);
});

test("recognises JavaScript ReferenceErrors", async () => {
  const result = await handleRequest({
    action: "analyze_error",
    errorMessage: "ReferenceError: username is not defined"
  });

  assert.equal(result.success, true);
  assert.equal(result.result.recognized, true);
  assert.equal(result.result.type, "ReferenceError");
});

test("rejects unknown assistant actions", async () => {
  const result = await handleRequest({
    action: "unknown_action"
  });

  assert.equal(result.success, false);
  assert.equal(result.error, "Unknown action: unknown_action");
});
