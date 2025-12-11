import { formatDegree } from "../../utils/formatters";

const WeatherSlide = ({ data, isToday }) => {
  return (
    <div className="flex flex-col h-full pb-8">
      <div className="text-center py-2 bg-gray-50 border-b border-gray-100">
        <div className="font-bold text-gray-800 text-lg">
          {isToday ? "Bugün" : data.day}
        </div>
        <div className="text-xs text-gray-500">{data.date}</div>
      </div>
      <div className="flex flex-col items-center py-6 stagger-item delay-100">
        <img
          src={data.icon}
          alt={data.description}
          className="w-24 h-24 drop-shadow-md hover:scale-110 transition-transform duration-300"
        />
        <div className="flex items-start mt-2">
          <span className="text-6xl font-extrabold text-gray-800 tracking-tighter">
            {formatDegree(data.degree)}
          </span>
        </div>
        <p className="text-gray-500 font-medium capitalize mt-1 text-lg">
          {data.description}
        </p>
      </div>
      <div className="grid grid-cols-3 gap-2 px-4 stagger-item delay-200">
        <div className="bg-blue-50 p-2 rounded-lg flex flex-col items-center hover:bg-blue-100 transition-colors">
          <span className="text-xs text-blue-400 font-bold uppercase">Nem</span>
          <span className="text-gray-700 font-semibold mt-1">
            %{data.humidity}
          </span>
        </div>
        <div className="bg-orange-50 p-2 rounded-lg flex flex-col items-center hover:bg-orange-100 transition-colors">
          <span className="text-xs text-orange-400 font-bold uppercase">
            Gündüz
          </span>
          <span className="text-gray-700 font-semibold mt-1">
            {formatDegree(data.max)}
          </span>
        </div>
        <div className="bg-indigo-50 p-2 rounded-lg flex flex-col items-center hover:bg-indigo-100 transition-colors">
          <span className="text-xs text-indigo-400 font-bold uppercase">
            Gece
          </span>
          <span className="text-gray-700 font-semibold mt-1">
            {formatDegree(data.min)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default WeatherSlide;
