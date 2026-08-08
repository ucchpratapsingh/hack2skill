const {
  buildEmailPrompt
} = require("../prompts/emailAnalysisPrompt");

// Replace this function with your chosen AI SDK/API.
async function callAI(prompt) {

  /*
    Example:

    const response = await client.responses.create({
      model: "YOUR_MODEL",
      input: prompt
    });

    return response.output_text;
  */

  throw new Error(
    "Connect your AI provider in callAI()"
  );
}

async function analyzeEmailWithAI(email) {

  const prompt =
    buildEmailPrompt(email);

  const raw =
    await callAI(prompt);

  let result;

  try {
    result = JSON.parse(raw);
  } catch {
    throw new Error(
      "AI returned invalid JSON"
    );
  }

  return result;
}

module.exports = {
  analyzeEmailWithAI
};