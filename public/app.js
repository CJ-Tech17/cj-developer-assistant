const form = document.querySelector("#assistant-form");
const actionSelect = document.querySelector("#action");
const inputLabel = document.querySelector("#input-label");
const inputText = document.querySelector("#input-text");
const analyzeButton = document.querySelector("#analyze-button");
const resultBox = document.querySelector("#result-box");

function updateInputField() {
  const isCodeAnalysis = actionSelect.value === "analyze_code";

  inputLabel.textContent = isCodeAnalysis
    ? "Paste your code"
    : "Paste your JavaScript error";

  inputText.placeholder = isCodeAnalysis
    ? "Paste your code here..."
    : "Example: ReferenceError: username is not defined";
}

function addText(parent, tag, text, className = "") {
  const element = document.createElement(tag);
  element.textContent = text;

  if (className) {
    element.className = className;
  }

  parent.appendChild(element);
  return element;
}

function showMessage(message, isError = false) {
  resultBox.replaceChildren();
  addText(
    resultBox,
    "p",
    message,
    isError ? "result-error" : "result-message"
  );
}

function renderCodeAnalysis(result) {
  const summary = result.summary;

  addText(resultBox, "h3", "Code Analysis Results");

  const summaryList = document.createElement("ul");
  summaryList.className = "result-summary";

  [
    `Total lines: ${summary.totalLines}`,
    `Total characters: ${summary.totalCharacters}`,
    `Findings: ${summary.findingsCount}`
  ].forEach((item) => {
    addText(summaryList, "li", item);
  });

  resultBox.appendChild(summaryList);

  addText(resultBox, "h4", "Findings");

  if (result.findings.length === 0) {
    addText(resultBox, "p", "No findings. Your code passed these checks.");
    return;
  }

  const findingsList = document.createElement("ul");
  findingsList.className = "findings-list";

  result.findings.forEach((finding) => {
    const item = document.createElement("li");

    addText(
      item,
      "strong",
      `Line ${finding.line} · ${finding.type}`
    );

    addText(item, "p", finding.message);
    findingsList.appendChild(item);
  });

  resultBox.appendChild(findingsList);
}

function renderErrorAnalysis(result) {
  addText(resultBox, "h3", "Error Analysis Results");

  addText(
    resultBox,
    "p",
    result.recognized
      ? "A matching error pattern was recognised."
      : "This error pattern was not recognised."
  );

  if (result.type) {
    addText(resultBox, "h4", "Error Type");
    addText(resultBox, "p", result.type);
  }

  if (result.explanation) {
    addText(resultBox, "h4", "Explanation");
    addText(resultBox, "p", result.explanation);
  }

  if (result.suggestion) {
    addText(resultBox, "h4", "Suggested Next Step");
    addText(resultBox, "p", result.suggestion);
  }
}

actionSelect.addEventListener("change", updateInputField);

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const action = actionSelect.value;
  const input = inputText.value.trim();

  if (!input) {
    showMessage("Please enter some text before analysing.", true);
    return;
  }

  const requestBody = {
    action,
    [action === "analyze_code" ? "code" : "errorMessage"]: input
  };

  analyzeButton.disabled = true;
  analyzeButton.textContent = "Analysing...";
  showMessage("Your request is being analysed...");

  try {
    const response = await fetch("/api/assistant", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(requestBody)
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      showMessage(
        data.error || data.result?.error || "The request could not be completed.",
        true
      );
      return;
    }

    resultBox.replaceChildren();

    if (action === "analyze_code") {
      renderCodeAnalysis(data.result);
    } else {
      renderErrorAnalysis(data.result);
    }

  } catch (error) {
    showMessage(
      "Unable to connect to the assistant. Check that the server is running.",
      true
    );
  } finally {
    analyzeButton.disabled = false;
    analyzeButton.textContent = "Analyse";
  }
});

updateInputField();
