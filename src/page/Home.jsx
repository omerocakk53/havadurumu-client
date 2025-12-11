import InfoPopup from "../components/popup/index";
import TurkeyMap from "../components/turkey-map/index";
import { useWeather } from "../hook/useWeather";

export default function Home() {
  const { selectedCity, weatherData, loading, fetchWeather, closeWeather } =
    useWeather();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen weather-bg">
      <div className="w-full max-w-6xl p-4 z-10 animate-map-enter">
        <div className="transition-transform duration-500 hover:scale-[1.01] drop-shadow-2xl">
          <TurkeyMap onClick={fetchWeather} />
        </div>
      </div>

      {selectedCity && (
        <InfoPopup
          city={selectedCity}
          weatherData={weatherData}
          loading={loading}
          onClose={closeWeather}
        />
      )}
    </div>
  );
}
