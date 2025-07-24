// src/api.js
import axios from 'axios';

export async function getPredictions(file) {
  const form = new FormData();
  form.append("file", file);
  const res = await axios.post("/api/predict", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}
