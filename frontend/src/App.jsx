import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import Game from "./pages/Game";

export default function App() {
  const [userId, setUserId] = useState(null);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home setUserId={setUserId} />} />
        <Route path="/game" element={<Game userId={userId} />} />
      </Routes>
    </BrowserRouter>
  );
}
