import axios from "axios";

const BASE_URL = "https://phplaravel-784437-5398658.cloudwaysapps.com/api";

// Create an Axios instance
const api = axios.create({
  baseURL: BASE_URL
});

// Add a request interceptor to include the token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export default {
  /**
   * Create a new registration
   */
  createRegistration(body) {
    return api.post("/register", body);
  },

  /**
   * Create mail OTP
   */
  createOtp(body) {
    return api.post("/otp-mail", body);
  },

  /**
   * Create a new login
   */
  createLogin(body) {
    return api.post("/login", body);
  },

  /**
   * Add catalogue
   */
  addCatalogue(body) {
    return api.post("/catalogue", body);
  },
};
