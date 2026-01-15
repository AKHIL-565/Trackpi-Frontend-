import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_SERVER_URL || "http://localhost:3001"; // Use environment variable or fallback

// export const getSelection = async () => {
//     return await axios.get(`${import.meta.env.VITE_SERVER_URL}/api/selection`) 
// };

export const getSelection = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/selection`);
    return response.data; // Axios automatically parses JSON
  } catch (error) {
    console.error("API Error:", error.response?.data || error.message);
    throw error; // Ensure the calling function can handle the error
  }
};

export const saveSelection = async (data) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/selection`, data, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (error) {
    console.error("API Error:", error.response?.data || error.message);
    throw error;
  }
};
