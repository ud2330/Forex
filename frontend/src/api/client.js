import axios from "axios";

const api = axios.create({ baseURL: "/api" });

export const fetchPairs          = ()              => api.get("/rates/pairs").then(r => r.data);
export const fetchHistory        = (base, days=30) => api.get("/rates/history", { params: { base, days } }).then(r => r.data);
export const fetchConvert        = (amount, base, from_currency, to_currency) =>
  api.get("/calculator/convert", { params: { amount, base, from_currency, to_currency } }).then(r => r.data);
export const fetchConversionTable = (base, from_currency, to_currency) =>
  api.get("/calculator/table", { params: { base, from_currency, to_currency } }).then(r => r.data);
export const fetchStrength       = ()              => api.get("/strength/").then(r => r.data);
export const fetchNews           = ()              => api.get("/news/").then(r => r.data);
export const fetchEvents         = ()              => api.get("/news/events").then(r => r.data);
export const fetchWeekly         = (base)          => api.get("/timing/weekly", { params: { base } }).then(r => r.data);
export const fetchForecast       = (base)          => api.get("/timing/forecast", { params: { base } }).then(r => r.data);
