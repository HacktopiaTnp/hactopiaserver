const OpenAI = require("openai");

let client = null;

function getOpenAIClient() {
  if (!process.env.OPENAI_API_KEY) {
    return null;
  }

  if (!client) {
    client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
  }

  return client;
}

async function generateInteractionSummary(rawNotes) {
  const openai = getOpenAIClient();

  // Fallback if key is missing
  if (!openai) {
    console.warn("⚠️ OPENAI_API_KEY not found. Using raw notes as summary.");
    return rawNotes;
  }

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "Summarize recruiter interaction notes in a professional, concise manner suitable for placement records."
      },
      {
        role: "user",
        content: rawNotes
      }
    ],
    temperature: 0.3
  });

  return response.choices[0].message.content.trim();
}

module.exports = generateInteractionSummary;
