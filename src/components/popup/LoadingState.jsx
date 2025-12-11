const LoadingState = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[350px] space-y-3">
      <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-100 border-t-blue-600"></div>
      <p className="text-gray-400 text-sm font-medium">Yükleniyor...</p>
    </div>
  );
};

export default LoadingState;