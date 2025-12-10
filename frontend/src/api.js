// frontend/src/api.js
export const getCases = async () => {
  const res = await fetch("http://localhost:8000/cases");
  if (!res.ok) throw new Error("Erreur API");
  return res.json();
};

export const getCaseByNumber = async (numero) => {
  const res = await fetch(`http://localhost:8000/cases/${numero}`);
  if (!res.ok) throw new Error("Case non trouvée");
  return res.json();
};
