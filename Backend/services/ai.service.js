const { generateContent } = require("../config/ai");
const createWeeklyAnalysisPrompt = require(
  "../prompts/weeklyAnalysis.prompt"
);
const createLearningPlanPrompt = require(
  "../prompts/learningPlan.prompt"
);
const generateLearningPlan = async ({
  profile,
  weeklyAnalysis,
}) => {
  try {
    const prompt = createLearningPlanPrompt({
      profile,
      weeklyAnalysis,
    });

    const result = await generateContent(prompt);

    const text = result.response.text();

    console.log("LEARNING PLAN AI RESPONSE:");
    console.log(text);

    const data = JSON.parse(text);

    return data;
  } catch (error) {
    console.error(
      "Learning Plan AI Error:",
      error
    );

    throw error;
  }
};
const generateWeeklyAnalysis = async ({
  profile,
  activities,
  quizAttempts,
}) => {
  try {
    const prompt = createWeeklyAnalysisPrompt({
      profile,
      activities,
      quizAttempts,
    });

    const result = await generateContent(prompt);

    const text = result.response.text();

    console.log("WEEKLY AI RESPONSE:");
    console.log(text);

    const data = JSON.parse(text);

    return data;
  } catch (error) {
    console.error(
      "Weekly Analysis AI Error:",
      error
    );

    throw error;
  }
};
const generateQuizQuestions = async (
  topic,
  totalQuestions
) => {
  try {
    const prompt = `
You are a quiz generator for an AI learning platform.

Generate ${totalQuestions} multiple-choice questions
about "${topic}".

Rules:
- Each question must have exactly 4 options.
- Only one option is correct.
- Questions should be educational and clear.
- Return ONLY valid JSON.
- Do not use markdown.
- Do not add explanations.

Return exactly:

{
  "questions": [
    {
      "question": "Question text",
      "options": [
        "Option 1",
        "Option 2",
        "Option 3",
        "Option 4"
      ],
      "correctAnswer": "Option 1"
    }
  ]
}
`;

    const result = await generateContent(prompt);

    const text = result.response.text().trim();
    const jsonText = text
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    const data = JSON.parse(jsonText);

    if (!data || !Array.isArray(data.questions)) {
      throw new Error("AI response did not contain a questions array");
    }

    return data.questions;
  } catch (error) {
    console.error("AI Quiz Generation Error:", error);
    throw error;
  }
};

module.exports = {
  generateLearningPlan,
  generateWeeklyAnalysis,
  generateQuizQuestions,
};