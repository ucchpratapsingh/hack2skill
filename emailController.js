const {
  analyzeEmailWithAI
} = require("../services/aiService");

async function analyzeEmail(req, res) {

  try {

    const { email } = req.body;

    if (!email || typeof email !== "string") {
      return res.status(400).json({
        message: "Email content is required."
      });
    }

    if (email.length > 30000) {
      return res.status(400).json({
        message: "Email is too large."
      });
    }

    const result =
      await analyzeEmailWithAI(email);

    return res.json(result);

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      message: "AI analysis failed."
    });
  }
}

module.exports = {
  analyzeEmail
};