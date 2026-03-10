import axios from "axios";
const BASE_URL = process.env.EXPO_PUBLIC_BASEURL || "https://69b00ab4c63dd197febb111a.mockapi.io/qe123123";
console.log("Using API Base URL:", BASE_URL);
export const apiClient = axios.create({
  baseURL: "https://69b00ab4c63dd197febb111a.mockapi.io/qe123123",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

