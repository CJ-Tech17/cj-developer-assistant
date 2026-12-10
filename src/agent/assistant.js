import { Sentry } from "../instrument.js";
import { analyzeCode } from "../tools/code-analysis.js";
import { analyzeError } from "../tools/error-analyzer.js";

export async function handleRequest(request) {
  return Sentry.startSpan(
    {
      name: "assistant.handle_request",
      op: "function"
    },
    async () => {
      if (!request || typeof request !== "object" || Array.isArray(request)) {
        return {
          success: false,
          error: "Invalid assistant request."
        };
      }

      const { action, code, errorMessage } = request;

      switch (action) {
        case "analyze_code": {
          return Sentry.startSpan(
            {
              name: "assistant.analyze_code",
              op: "function"
            },
            () => {
              const result = analyzeCode(code);

              return {
                success: result.success,
                agent: "CJ Developer Assistant",
                action: "analyze_code",
                result
              };
            }
          );
        }

        case "analyze_error": {
          return Sentry.startSpan(
            {
              name: "assistant.analyze_error",
              op: "function"
            },
            () => {
              const result = analyzeError(errorMessage);

              return {
                success: result.success,
                agent: "CJ Developer Assistant",
                action: "analyze_error",
                result
              };
            }
          );
        }

        default:
          return {
            success: false,
            agent: "CJ Developer Assistant",
            error: `Unknown action: ${action ?? "not provided"}`
          };
      }
    }
  );
}
