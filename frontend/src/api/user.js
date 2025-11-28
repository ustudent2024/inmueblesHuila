import axios from "./axios";

export const getUserProfileRequest = () => axios.get("/profile");
export const updateUserProfileRequest = (data) => axios.put("/profile", data);