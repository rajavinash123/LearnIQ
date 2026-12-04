const createLearningPlanPrompt = ({
  profile,
  weeklyAnalysis,
}) => {
  return `
You are an AI learning planner for LearnIQ.

Create a personalized 7-day learning plan.

LEARNER PROFILE:
${JSON.stringify(profile)}

WEEKLY ANALYSIS:
${JSON.stringify(weeklyAnalysis)}


Create a realistic plan based on:
- learner skill level
- learner interests
- learner goal
- daily study time
- weaknesses
- recommended topics
- focus topics

Return ONLY valid JSON.

Return exactly this structure:

{
  "title": "7-Day Personalized Learning Plan",
  "goal": "Learner goal",
  "durationDays": 7,
  "dailyStudyTime": 60,
  "focusTopics": [
    "Topic 1",
    "Topic 2"
  ],
  "days": [
    {
      "day": 1,
      "topic": "Topic name",
      "tasks": [
        "Task 1",
        "Task 2",
        "Task 3"
      ],
      "estimatedMinutes": 60
    }
  ]
}

Rules:
- Generate exactly 7 days.
- Do not create duplicate days.
- Keep tasks practical.
- Respect the learner's dailyStudyTime.
- Start from the learner's current skill level.
- Focus more on weaknesses and recommended topics.
- Do not invent information about the learner.
- Do not use Markdown.
- Do not add explanations outside JSON.
`;
};

module.exports = createLearningPlanPrompt;