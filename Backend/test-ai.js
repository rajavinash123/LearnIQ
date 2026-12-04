require("dotenv").config();

const {
  generateQuizQuestions,
} = require("./services/ai.service");

const testAI = async () => {
  try {
    const questions = await generateQuizQuestions(
      "JavaScript",
      3
    );

    console.log("\nFINAL QUESTIONS:\n");
    console.log(JSON.stringify(questions, null, 2));
  } catch (error) {
    console.error("Test failed:", error.message);
  }
};

testAI();