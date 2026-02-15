import { api } from "./api";

// export const registerUser = async (data) => {
//   try {
//     const res = await api.post("/auth/register", data);
//     return res;
//   } catch (error) {
//     console.error("Register Error:", error.response?.data);
//     throw error;
//   }
// };

// second method

export const registerUser = (data) => api.post("/auth/register", data);

// export const loginUser = async (data) => {
//   try {
//     const res = await api.post("/auth/login", data);
//     return res;
//   } catch (error) {
//     console.error("Login Error:", error.response?.data);
//     throw error;
//   }
// };

// second method

export const loginUser = (data) => api.post("/auth/login", data);

export const getMe = () => api.get("/auth/me");
