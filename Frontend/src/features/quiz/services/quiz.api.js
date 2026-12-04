import api from "../../../services/api";

export const startQuizAttempt = async (assessmentId) => (await api.post("/quiz-attempts", { assessmentId })).data;
export const getQuizAttempt = async (id) => (await api.get(`/quiz-attempts/${id}`)).data;
export const submitQuizAttempt = async (id, answers) => (await api.put(`/quiz-attempts/${id}/submit`, { answers })).data;
