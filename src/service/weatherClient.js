import axiosClient from "../api/axiosClient";

const weatherService = {
  /**
   * Belirli bir şehrin verisini getirir.
   * Endpoint: GET /weather/ankara
   * @param {string} city - Şehir ismi (örn: 'istanbul')
   */
  getCityWeather: async (city) => {
    try {
      const response = await axiosClient.get(`/weather/${city}`);
      if (response.success === true) {
        return response.data;
      }
      if (response.data && response.data.success === true) {
        return response.data.data;
      }
      return null;
    } catch (error) {
      return error;
    }
  },
};

export default weatherService;
