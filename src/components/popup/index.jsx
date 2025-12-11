import PopupHeader from "./PopupHeader";
import PopupFooter from "./PopupFooter";
import LoadingState from "./LoadingState";
import WeatherSlider from "./WeatherSlider";

const InfoPopup = ({ city, weatherData, loading, onClose }) => {
  return (
    <div className="fixed top-4 left-4 z-50 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden font-sans animate-popup-enter">
      <PopupHeader
        cityName={city.name}
        plateNumber={city.plateNumber}
        onClose={onClose}
      />

      <div className="p-0 relative min-h-[350px] bg-white">
        {loading ? (
          <LoadingState />
        ) : weatherData ? (
          <WeatherSlider weatherData={weatherData} />
        ) : (
          <div className="flex flex-col items-center justify-center h-[350px]">
            <p className="text-red-400 font-medium">Veri alınamadı.</p>
          </div>
        )}
      </div>

      <PopupFooter />
    </div>
  );
};

export default InfoPopup;
