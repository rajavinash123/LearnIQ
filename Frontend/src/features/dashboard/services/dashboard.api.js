import api from "../../../services/api";

export const getDashboard = async () => (await api.get("/dashboard")).data;
