import api from "../../services/api";

export const registerUser = async (data) => {
  const response = await api.post("/auth/register", data);

  return response.data;
};

export const loginUser = async (data) => {
  const response = await api.post("/auth/login", data);

  return response.data;
};

export const logoutUser = async () => {
  const response = await api.post("/auth/logout");

  return response.data;
};

export const refreshToken = async () => {
  const response = await api.post("/auth/refresh");

  return response.data;
};

export const getCurrentUser = async (token) => {
  const response = await api.get("/users/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};