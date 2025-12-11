import { capitalizeCity } from '../../utils/formatters';

const PopupHeader = ({ cityName, plateNumber, onClose }) => {
  return (
    <div className="bg-blue-600 p-4 flex justify-between items-center text-white shadow-md">
      <div>
        <h2 className="text-xl font-bold tracking-wide">
            {capitalizeCity(cityName)}
        </h2>
        <span className="text-xs text-blue-200 font-medium">Plaka: {plateNumber}</span>
      </div>
      <button 
        onClick={onClose} 
        className="bg-white/20 hover:bg-white/30 text-white rounded-full w-8 h-8 flex items-center justify-center transition-colors text-sm"
      >
        ✕
      </button>
    </div>
  );
};

export default PopupHeader;