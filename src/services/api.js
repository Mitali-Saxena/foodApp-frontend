import axios from "axios";
const API = axios.create({
baseURL: "https://foodapp-zm82.onrender.com", // ✅ your backend base URL
});

export const setToken = (token) => {
  if (token) API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  else delete API.defaults.headers.common["Authorization"];
};

export default API;
