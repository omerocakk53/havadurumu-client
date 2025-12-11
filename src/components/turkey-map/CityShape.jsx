import { motion } from "framer-motion";
import { useMemo } from "react";
import { pseudoRandom } from "./utils";

const CityShape = ({ city, onMouseEnter, onMouseLeave, onClick, isHovered }) => {
  const initialConfig = useMemo(() => {
    const seed = city.name;
    return {
      x: (pseudoRandom(seed + "X") - 0.5) * 2000,
      y: (pseudoRandom(seed + "Y") - 0.5) * 1500,
      rotate: (pseudoRandom(seed + "R") - 0.5) * 360,
      delay: pseudoRandom(seed + "D") * 1.5,
    };
  }, [city.name]);

  const variants = {
    hidden: { 
      opacity: 0, 
      x: initialConfig.x, 
      y: initialConfig.y, 
      rotate: initialConfig.rotate, 
      scale: 0 
    },
    visible: { 
      opacity: 1, 
      x: 0, 
      y: 0, 
      rotate: 0, 
      scale: 1,
      transition: { 
        type: "spring", 
        stiffness: 40, 
        damping: 15, 
        delay: initialConfig.delay, 
        duration: 1.2 
      }
    },
    hover: { 
      stroke: "#ffffff",
      strokeWidth: 2, 
      scale: 1.05,
      zIndex: 50, // Hover olan öne çıksın
      transition: { duration: 0.1 } // Tepki süresini hızlandırdık
    }
  };

  return (
    <motion.path
      d={city.path}
      variants={variants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      onMouseEnter={() => onMouseEnter(city)}
      onMouseLeave={onMouseLeave}
      onClick={() => onClick && onClick(city)}
      fill={isHovered ? "#ef4444" : "#3b82f6"}
      stroke="#eff6ff"
      strokeWidth={0.5}
      style={{ 
        cursor: "pointer",
        transformBox: "fill-box", 
        transformOrigin: "center" 
      }}
    />
  );
};

export default CityShape;