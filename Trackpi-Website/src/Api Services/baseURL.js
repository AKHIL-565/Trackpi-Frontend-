import axios from "axios";

const baseUrl = import.meta.env.VITE_SERVER_URL || 'http://localhost:3001';
console.log("API Base URL:", baseUrl); // Debug the base URL

const instance = axios.create({
  baseURL: baseUrl,
  timeout: 600000,
  headers: {
    Authorization: localStorage.getItem("adminToken")
      ? `Bearer ${localStorage.getItem("adminToken")}`
      : '',
  },
});

export default instance;
