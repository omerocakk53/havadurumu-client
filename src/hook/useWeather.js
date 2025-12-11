import { useState } from "react";
import weatherService from "../service/weatherClient";

export const useWeather = () => {
  const [selectedCity, setSelectedCity] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async (city) => {
    setSelectedCity(city);
    setWeatherData(null);
    setLoading(true);

    try {
      const data = await weatherService.getCityWeather(city.id);
      if (data) {
        setWeatherData(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const closeWeather = () => {
    setSelectedCity(null);
    setWeatherData(null);
  };

  return {
    selectedCity,
    weatherData,
    loading,
    fetchWeather,
    closeWeather,
  };
};
