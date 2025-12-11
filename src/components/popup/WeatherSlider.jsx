import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import WeatherSlide from "./WeatherSlide";

// Swiper CSS'leri
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const WeatherSlider = ({ weatherData }) => {
  if (!weatherData) return null;

  return (
    <Swiper
      modules={[Navigation, Pagination]}
      spaceBetween={0}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      className="h-full"
    >
      {weatherData.map((data, index) => (
        <SwiperSlide key={index}>
          {/* isToday prop'u ilk eleman (0. index) ise true olur */}
          <WeatherSlide data={data} isToday={index === 0} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default WeatherSlider;
