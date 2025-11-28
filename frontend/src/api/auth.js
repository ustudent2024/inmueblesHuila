import axios from "./axios";

export const loginRequest = (data) => axios.post("/auth/login", data);
export const verifyTokenRequest = () => axios.get("/auth/verify");
export const logoutRequest = () => axios.post("/auth/logout");
export const registerRequest = (data) => axios.post("/auth/register", data);
