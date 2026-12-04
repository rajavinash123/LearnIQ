import api from "../../../services/api";

export const getProfile = async () => (await api.get("/users/profile")).data;
export const updateProfile = async (payload) => (await api.put("/users/profile", payload)).data;
