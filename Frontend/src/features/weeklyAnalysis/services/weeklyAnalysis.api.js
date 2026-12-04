import api from "../../../services/api";

export const getWeeklyAnalysis = async () => (await api.get("/weekly-analysis")).data;
export const generateWeeklyAnalysis = async () => (await api.post("/weekly-analysis")).data;
