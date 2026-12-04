import api from "../../../services/api";

export const generateLearningPlan = async () => (await api.post("/learning-plans")).data;
export const getLearningPlan = async () => (await api.get("/learning-plans")).data;
