import axios from "axios";

const COUNT_URL = "https://phplaravel-784437-5437649.cloudwaysapps.com/api";
const BASE_URL = "https://phplaravel-784437-5398658.cloudwaysapps.com/api";

// Create an Axios instance
const api = axios.create({
  baseURL: BASE_URL,
  countURL: COUNT_URL,
});

// Add a request interceptor to include the token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log("Sending token:", token); // Debug: log the token being sent
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle common errors
api.interceptors.response.use(
  (response) => {
    // Check if the response status is successful (2xx)
    if (response.status >= 200 && response.status < 300) {
      return response;
    }
    return Promise.reject(new Error("Invalid response status"));
  },
  (error) => {
    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      console.error("API Error Response:", error.response);

      // Handle specific status codes
      switch (error.response.status) {
        case 401:
          // Unauthorized - clear local storage and redirect to login
          localStorage.removeItem("authToken");
          localStorage.removeItem("userRole");
          localStorage.removeItem("identifier");
          window.location.href = "/auth/sign-in";
          break;
        case 403:
          // Forbidden
          console.error("Access forbidden");
          break;
        case 404:
          // Not found
          console.error("Resource not found");
          break;
        case 500:
          // Server error
          console.error("Server error");
          break;
      }
    } else if (error.request) {
      // The request was made but no response was received
      console.error("No response received:", error.request);
    } else {
      // Something happened in setting up the request
      console.error("Request setup error:", error.message);
    }
    return Promise.reject(error);
  }
);

export default {
  /**
   * Create a new registration
   */
  async createRegistration(body) {
    const response = await api.post("/register", body);
    return response;
  },

  /**
   * Create mail OTP
   */
  async createOtp(body) {
    const response = await api.post("/otp-mail", body);
    return response;
  },

  /**
   * Create a new login
   */
  async createLogin(body) {
    const response = await api.post("/login", body);
    if (response && response.data) {
      // Store the whole user object or just the needed fields
      localStorage.setItem("user", JSON.stringify(response.data.data.user));

      localStorage.setItem("authToken", response.data.token);
      // Store any other relevant data
    }
    return response;
  },

  /**
   * Get all catalogues
   * @param {Object} params - Query parameters (identifier, per_page)
   */
  async getAllCatalogues(params) {
    const response = await api.get("/catalogue", { params });
    return response;
  },

  /**
   * Add catalogue (POST with query params)
   * @param {Object} params - Query parameters (source, composer_id, title, ISRC)
   */
  async addCatalogue(params) {
    const response = await api.post("/catalogue", null, { params });
    return response;
  },

  /**
   * Get a single catalogue by id and identifier
   * @param {string} id - Catalogue ID
   * @param {string} identifier - Identifier
   */
  async getCatalogue(id, identifier) {
    const response = await api.get(`/catalogue/${id}/${identifier}`);
    return response;
  },

  /**
   * Update a catalogue by id and identifier
   * @param {string} id - Catalogue ID
   * @param {string} identifier - Identifier
   * @param {Object} params - Query parameters (source, composer_id, title, ISRC)
   */
  async updateCatalogue(id, identifier, params) {
    const response = await api.put(`/catalogue/${id}/${identifier}`, null, {
      params,
    });
    return response;
  },

  /**
   * Delete a catalogue by id and identifier
   * @param {string} id - Catalogue ID
   * @param {string} identifier - Identifier
   */
  async deleteCatalogue(id, identifier) {
    const response = await api.delete(`/catalogue/${id}/${identifier}`);
    return response;
  },

  /**
   * Get all composers
   */
  async getAllComposers(identifier) {
    const response = await api.get(`/composer/all/${identifier}`);
    return response;
  },

  /**
   * Get a single composer by id
   * @param {string} id - Composer ID
   */
  async getComposer(id) {
    const response = await api.get(`/composer/${id}`);
    return response;
  },

  /**
   * Create a new composer
   * @param {Object} data - Composer data
   */
  async addComposer(data) {
    const response = await api.post("/composer", data);
    return response;
  },

  /**
   * Update a composer
   * @param {string} id - Composer ID
   * @param {Object} data - Updated composer data
   */
  async updateComposer(id, data) {
    const response = await api.put(`/composer/${id}`, data);
    return response;
  },

  /**
   * Delete a composer
   * @param {string} id - Composer ID
   */
  async deleteComposer(id) {
    const response = await api.delete(`/composer/${id}`);
    return response;
  },

  /**
   * Get wallet transactions
   * @param {Object} params - Query parameters (if any)
   */
  async getWalletTransactions(params) {
    const response = await api.get("/wallet/transactions", { params });
    console.log(response);
    return response;
  },

  /**
   * Get wallet details
   * @param {Object} params - Query parameters (if any)
   */
  async getWallet(params) {
    const response = await api.get("/wallet", { params });
    return response;
  },

  // /**
  //  * Get countries
  //  * @param {Object} params - Query parameters (if any)
  //  */
  // async getCountries(params) {
  //   const response = await api.get("/countries", { params });
  //   console.log(response);
  //   return response;
  // },

  /**
   * Get countries
   * @param {Object} params - Query parameters (if any)
   */
  async getCountries(params) {
    const token = localStorage.getItem("authToken");

    const config = {
      headers: {},
    };

    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
      console.log("Sending token:", token); // Optional: for debugging
    }

    try {
      const response = await axios.get(
        `${COUNT_URL}/countries`,
        params,
        config
      );
      return response.data.countries;
    } catch (error) {
      console.error("Error fetching countries:", error);
      throw error;
    }
  },

  /**
   * Update profile
   * @param {string} id - Composer ID
   * @param {Object} data - Updated composer data
   */
  async updateProfile(data) {
    const response = await api.post(`/update-profile`, data);
    return response;
  },
};
