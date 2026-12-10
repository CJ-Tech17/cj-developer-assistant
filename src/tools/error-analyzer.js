const errorPatterns = [
  {
    pattern: /ReferenceError: (.+?) is not defined/i,
    type: "ReferenceError",
    explanation: "JavaScript cannot find the variable or function being referenced.",
    suggestion: "Check the spelling and make sure the variable or function is declared and accessible."
  },
  {
    pattern: /Cannot read propert(?:y|ies) of (null|undefined)/i,
    type: "TypeError",
    explanation: "Your code is trying to access a property on a null or undefined value.",
    suggestion: "Check that the value exists before accessing its properties."
  },
  {
    pattern: /is not a function/i,
    type: "TypeError",
    explanation: "Your code is attempting to call a value that is not a function.",
    suggestion: "Check the value's type and confirm that the function name is correct."
  },
  {
    pattern: /SyntaxError: Unexpected token/i,
    type: "SyntaxError",
    explanation: "JavaScript encountered a token in a position where it was not expected.",
    suggestion: "Check nearby brackets, parentheses, commas, and other syntax."
  },
  {
    pattern: /Cannot find module|ERR_MODULE_NOT_FOUND/i,
    type: "Module Error",
    explanation: "Node.js could not locate the requested module.",
    suggestion: "Check the import path, filename, and whether the required package is available."
  }
];

export function analyzeError(errorMessage) {
  if (
    typeof errorMessage !== "string" ||
    errorMessage.trim() === ""
  ) {
    return {
      success: false,
      error: "Please provide a JavaScript error message."
    };
  }

  const match = errorPatterns.find(item =>
    item.pattern.test(errorMessage)
  );

  if (!match) {
    return {
      success: true,
      recognized: false,
      message: "This error is not covered by the current analyzer.",
      suggestion: "Review the complete error message and relevant code."
    };
  }

  return {
    success: true,
    recognized: true,
    type: match.type,
    explanation: match.explanation,
    suggestion: match.suggestion
  };
}
