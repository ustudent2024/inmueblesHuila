import axios from "./axios";

export const getAllPropertiesRequest = () => axios.get("/properties/all");
export const getPropertiesRequest = (filters) =>
  axios.get("/properties", { params: filters });
export const getPropertyByIdRequest = (id) =>
  axios.get(`/properties/${id}`);
export const createPropertyRequest = (data) =>
  axios.post("/properties", data);
export const updatePropertyRequest = (id, data) =>
  axios.put(`/properties/${id}`, data);
export const deletePropertyRequest = (id) =>
  axios.delete(`/properties/${id}`);
export const getMyPropertiesRequest = () =>
  axios.get("/properties/my");
