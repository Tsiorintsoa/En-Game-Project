// frontend/src/components/CaseCard.jsx
import React from "react";
import "./CaseCard.css";

const CaseCard = ({ caseData }) => {
  const isSpecial = caseData.groupe === 2;

  return (
    <div className={`case ${isSpecial ? "case-special" : "case-normal"}`}>
      <div className="case-number">{caseData.numero}</div>
      <div className="case-phrase">{caseData.phrase}</div>
    </div>
  );
};

export default CaseCard;
