import api from "../../../services/api";

export const getActivities = async () => (await api.get("/activities")).data;
export const createActivity = async (payload) => (await api.post("/activities", payload)).data;
export const updateActivity = async (id, payload) => (await api.put(`/activities/${id}`, payload)).data;
export const deleteActivity = async (id) => (await api.delete(`/activities/${id}`)).data;
