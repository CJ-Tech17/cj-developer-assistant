export function analyzeCode(code) {
  if (typeof code !== "string" || code.trim() === "") {
    return {
      success: false,
      error: "Please provide a code snippet to analyse."
    };
  }

  const lines = code.split("\n");
  const findings = [];

  lines.forEach((line, index) => {
    if (line.trimEnd() !== line) {
      findings.push({
        line: index + 1,
        type: "style",
        message: "This line contains trailing whitespace."
      });
    }

    if (line.includes("TODO") || line.includes("FIXME")) {
      findings.push({
        line: index + 1,
        type: "note",
        message: "This line contains a TODO or FIXME comment."
      });
    }
  });

  return {
    success: true,
    summary: {
      totalLines: lines.length,
      totalCharacters: code.length,
      findingsCount: findings.length
    },
    findings
  };
}