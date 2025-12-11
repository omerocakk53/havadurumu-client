import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo } from "react";
import citiesData from "./cities.json";
import CityShape from "./CityShape";
import { calculateCenter } from "./utils";

const HoverLabel = ({ city }) => {
  const center = useMemo(() => calculateCenter(city.path), [city]);

  return (
    <motion.foreignObject
      key={city.id} // Key eklemek animasyonun sıfırlanmasını sağlar
      x={center.x - 50} 
      y={center.y - 20}
      width={100}
      height={40}
      className="pointer-events-none overflow-visible"
      initial={{ opacity: 0, scale: 0.5, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: -10 }}
      exit={{ opacity: 0, scale: 0.5, y: 5, transition: { duration: 0.1 } }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="flex items-center justify-center w-full h-full">
        <span className="bg-slate-900/95 text-white backdrop-blur-md text-[11px] font-bold tracking-wide px-3 py-1.5 rounded-lg shadow-xl border border-white/20 whitespace-nowrap z-50">
          {city.name}
        </span>
      </div>
    </motion.foreignObject>
  );
};

const TurkeyMap = ({ onClick }) => {
  const [hoveredCity, setHoveredCity] = useState(null);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4">
      <div className="relative bg-white/80 backdrop-blur-xl border border-white/60 rounded-3xl shadow-2xl shadow-blue-900/10 w-full max-w-7xl overflow-hidden flex flex-col">
        <header className="pt-6 pb-2 px-6 text-center z-10">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-3xl font-black text-blue-950 tracking-tight"
          >
            TÜRKİYE HAVA DURUMU
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-blue-500 text-sm font-medium mt-1"
          >
            İsmini görmek istediğiniz şehrin üzerine gelin
          </motion.p>
        </header>

        <div className="relative w-full aspect-[2/1] md:aspect-[16/9] lg:aspect-[2.1/1]">
          {/* onMouseLeave buraya eklenerek fare boşluğa çıkınca da resetlenmesi garanti edilir */}
          <motion.svg
            viewBox="0 80 1050 550"
            className="w-full h-full drop-shadow-lg"
            style={{ overflow: "visible" }}
            onMouseLeave={() => setHoveredCity(null)}
          >
            {citiesData.map((city) => (
              <CityShape
                key={city.id}
                city={city}
                // isHovered prop'u renklendirmeyi tetikler
                isHovered={hoveredCity?.id === city.id}
                onMouseEnter={setHoveredCity}
                onMouseLeave={() => setHoveredCity(null)}
                onClick={onClick}
              />
            ))}

            <AnimatePresence>
              {hoveredCity && <HoverLabel city={hoveredCity} />}
            </AnimatePresence>
          </motion.svg>
        </div>
      </div>
    </div>
  );
};

export default TurkeyMap;