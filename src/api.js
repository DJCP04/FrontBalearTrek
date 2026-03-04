// src/api.js
import axios from "axios";

const apiBaseUrl = "/api";

const api = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: false,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// 🔑 Añadir token automáticamente
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// 🔐 LOGIN
export async function login(email, password) {
  const res = await api.post("/login", { email, password });
  return res.data;
}

// REGISTER
export async function register(formulario) {
  const res = await api.post("/register", formulario);
  return res.data;
}

// USER
export async function getUser() {
  const res = await api.get("/user");
  return res.data;
}

// LOGOUT
export async function logout() {
  await api.post("/logout");
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

// MEETINGS
export async function getMeetings() {
  const res = await api.get("/meeting");
  return res.data?.data ?? [];
}

// TREKS
export async function getTreks() {
  const res = await api.get("/treks"); // Asegúrate que tu backend tenga esta ruta
  return res.data?.data ?? [];
}

/* =========================
  PERFIL
========================= */

// ACTUALIZAR PERFIL
export async function updateProfile(data) {
  const res = await api.patch("/profile", data);
  return res.data;
}

// CAMBIAR CONTRASEÑA
export async function updatePassword(data) {
  const res = await api.put("/user/password", data);
  return res.data;
}

// BORRAR CUENTA
export async function deleteAccount(password) {
  const res = await api.delete("/profile", {
    data: { password },
  });

  localStorage.removeItem("token");
  localStorage.removeItem("user");

  return res.data;
}
// LUGARES REMARCABLES
export async function getPlaces(page = 1, type = "", municipality = "") {
  try {
    // Construimos query params según filtros y paginación
    const params = {};
    if (page) params.page = page;
    if (type) params.type = type;
    if (municipality) params.municipality = municipality;

    const res = await api.get("/places", { params });

    // Si el backend devuelve paginación: res.data.data, si no, res.data
    return res.data?.data ?? res.data;
  } catch (error) {
    console.error("Error al obtener lugares:", error);
    return [];
  }
}
// /Obtenemos  un meeting
export async function getMeeting(id) {
  const res = await api.get(`/meeting/${id}`);
  return res.data?.data ?? null;
}
//Obtenemos los comments
export async function getComments() {
  const res = await api.get("/comments");
  return res.data?.data ?? [];
}
export default api;