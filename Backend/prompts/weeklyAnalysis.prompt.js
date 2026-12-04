const createWeeklyAnalysisPrompt = ({
  profile,
  activities,
  quizAttempts,
}) => {
  return `
You are an AI learning coach for LearnIQ.

Analyze the learner's weekly learning activity.

LEARNER PROFILE:
${JSON.stringify(profile)}

WEEKLY ACTIVITIES:
${JSON.stringify(activities)}

QUIZ ATTEMPTS:
${JSON.stringify(quizAttempts)}

Analyze the learner and return ONLY valid JSON.

Return exactly this structure:

{
  "summary": "Short summary of the learner's week",
  "strengths": [
    "Strength 1",
    "Strength 2"
  ],
  "weaknesses": [
    "Weakness 1",
    "Weakness 2"
  ],
  "recommendations": [
    "Recommendation 1",
    "Recommendation 2"
  ],
  "focusTopics": [
    "Topic 1",
    "Topic 2"
  ]
}

Rules:
- Do not use Markdown.
- Do not add explanations outside JSON.
- Keep recommendations practical.
- Base the analysis only on the provided learner data.
- Do not invent activities or quiz results.
`;
};

module.exports = createWeeklyAnalysisPrompt;