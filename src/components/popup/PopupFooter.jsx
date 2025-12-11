import { useState, useEffect } from 'react';

const PopupFooter = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-gray-100 px-4 py-2 flex justify-start gap-2 items-center text-xs text-gray-500 border-t border-gray-200 z-10 relative">
      <span className="font-medium">Yerel Saat:</span>
      <span className="font-mono text-sm font-bold text-blue-600 tracking-wider">
        {time.toLocaleTimeString('tr-TR')}
      </span>
    </div>
  );
};

export default PopupFooter;