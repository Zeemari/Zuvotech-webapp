import axios from "axios";

const BASE_URL = "https://phplaravel-784437-5398658.cloudwaysapps.com/api"

export default {
    /**
   * Create a new registration
   * @param {Object} body - The payload for the registration
   * @returns {Promise} Axios promise containing the response
   */
  createRegistration(body) {
    return axios.post(`${BASE_URL}/register`, body);
  },

    /**
   * Create mail otp
   * @param {Object} body - The payload for the registration
   * @returns {Promise} Axios promise containing the response
   */
  createOtp(body) {
    return axios.post(`${BASE_URL}/otp-mail`, body);
  },

   /**
   * Create a new login
   * @param {Object} body - The payload for the registration
   * @returns {Promise} Axios promise containing the response
   */
   createLogin(body) {
    return axios.post(`${BASE_URL}/login`, body);
  },
}