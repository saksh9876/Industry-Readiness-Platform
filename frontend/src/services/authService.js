import api from "./api";

export const registerUser = async (userData) => {
  const response = await api.post("/auth/register", userData);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post("/auth/login", credentials);

  const token = response.data.token;

  if (token) {
    sessionStorage.setItem("token", token);
  }

  return response.data;
};
