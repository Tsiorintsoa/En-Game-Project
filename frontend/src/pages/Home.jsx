// frontend/src/pages/Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button.jsx";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-500 to-indigo-500 text-white">
      <h1 className="text-5xl font-bold mb-10">En-Game</h1>
      <Button text="Commencer à jouer" onClick={() => navigate("/game")} />
    </div>
  );
};

export default Home;
