// frontend/src/pages/Game.jsx
import React, { useEffect, useState } from "react";
import Button from "../components/Button.jsx";
import CaseCard from "../components/CaseCard.jsx";
import { getCases } from "../api.js";

const Game = () => {
  const [cases, setCases] = useState([]);
  const [randomNumber, setRandomNumber] = useState(null);
  const [activeCase, setActiveCase] = useState(null);

  useEffect(() => {
    getCases()
      .then((data) => setCases(data))
      .catch((err) => console.error("Erreur API:", err));
  }, []);

  const generateNumber = () => {
    const num = Math.floor(Math.random() * 23) + 1;
    setRandomNumber(num);

    const caseInfo = cases.find((c) => c.numero === num);
    if (!caseInfo) return;

    if (caseInfo.groupe === 1) {
      setActiveCase(caseInfo);
    } else {
      setActiveCase({ ...caseInfo, waitingMove: true });
    }
  };

  const moveCase = () => {
    if (activeCase) {
      setActiveCase({ ...activeCase, waitingMove: false });
    }
  };

  const closeActive = () => setActiveCase(null);

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Partie gauche : cases */}
      <div className="md:w-2/3 p-5 overflow-y-auto bg-gray-100">
        <h2 className="text-2xl font-bold mb-4">Cases</h2>
        <div className="grid grid-cols-5 gap-3">
          {cases.map((c) => (
            <CaseCard key={c.numero} caseData={c} />
          ))}
        </div>
      </div>

      {/* Partie droite : générateur */}
      <div className="md:w-1/3 p-5 flex flex-col items-center justify-center bg-gray-200">
        <h2 className="text-xl font-bold mb-4">Générateur</h2>
        <Button text="Tourner" onClick={generateNumber} />
        {activeCase && (
          <div className="mt-5 text-center">
            <h3 className="text-2xl font-bold mb-2">Case {activeCase.numero}</h3>
            <p className="mb-3">{activeCase.phrase}</p>
            {activeCase.waitingMove && (
              <Button text="Déplacer" onClick={moveCase} />
            )}
            <Button text="Done" onClick={closeActive} />
          </div>
        )}
        {randomNumber && <div className="mt-3 text-3xl font-bold">{randomNumber}</div>}
      </div>
    </div>
  );
};

export default Game;
