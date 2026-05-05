import axios from "axios";

const API = "http://localhost:5001/api/notes";

// helper to get token
const getToken = () => {
  return localStorage.getItem("token");
};

// GET NOTES
export const getNotes = async () => {
  const res = await axios.get(API, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
  return res.data;
};

// CREATE NOTE
export const createNote = async (data) => {
  const res = await axios.post(API, data, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
  return res.data;
};

// DELETE NOTE
export const deleteNote = async (id) => {
  const res = await axios.delete(`${API}/${id}`, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
  return res.data;
};

// UPDATE NOTE
export const updateNote = async (id, data) => {
  const res = await axios.put(`${API}/${id}`, data, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
  return res.data;
};