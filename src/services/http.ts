import axios from 'axios';
export const http = axios.create({ timeout: 15000 });
http.interceptors.response.use((res) => res, (err) => Promise.reject(err));
