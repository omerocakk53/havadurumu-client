import { Routes, Route } from "react-router-dom";
import Home from "../page/Home";
export default function Homeroute() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="*"
        element={
          <>
            <h1 className="text-6xl font-bold text-center my-4 text-red-500">
              404
            </h1>
          </>
        }
      />
    </Routes>
  );
}
