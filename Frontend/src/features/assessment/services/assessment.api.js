import api from "../../../services/api";

export const getAssessments = async () => (await api.get("/assessments")).data;
export const createAssessment = async (payload) => (await api.post("/assessments", payload)).data;
