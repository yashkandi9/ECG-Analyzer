import axios from "axios";

const API_BASE = "http://127.0.0.1:8000/api";

export const uploadSignalFile = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  const response = await axios.post(`${API_BASE}/predict`, formData);
  return response.data;
};

export const uploadImageFile = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  const response = await axios.post(`${API_BASE}/classify-ecg-image`, formData);
  return response.data;
};

export const fetchReportFromGPT = async (textContent) => {
  const response = await axios.post(`${API_BASE}/analyze-report`, { text: textContent });
  return response.data;
};

export const fetchHistory = async () => {
  const response = await axios.get(`${API_BASE}/history`);
  return response.data;
};
