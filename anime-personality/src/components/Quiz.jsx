import { useState, useEffect } from "react";
import animeData from "../data";

import { motion } from "framer-motion";
import { useSwipeable } from "react-swipeable";

export default function Quiz({ gender, anime, choices, setChoices, setStep }) {
  const [charIndex, setCharIndex] = useState(0);

  const currentAnime = animeData[gender].find(a => a.anime === anime);

  const characters = currentAnime.characters;


  const currentChar = characters[charIndex];

  // 👉 Next Character
  const nextChar = () => {
    if (charIndex < characters.length - 1) {
      setCharIndex(charIndex + 1);
    }
  };

  // 👉 Previous Character
  const prevChar = () => {
    if (charIndex > 0) {
      setCharIndex(charIndex - 1);
    }
  };

  // 👉 Select Character
  const handleSelect = () => {
    const updated = [...choices, currentChar];
    setChoices(updated);

    const currentAnimeIndex = animeData[gender].findIndex(a => a.anime === anime);

    if (currentAnimeIndex + 1 < animeData[gender].length) {
      const nextAnime = animeData[gender][currentAnimeIndex + 1].anime;

    setCharIndex(0);
    setStep("quiz");

  } else {
    localStorage.setItem("choices", JSON.stringify(updated));
  setStep("result");
}
  };

useEffect(() => {
  const handleKey = (e) => {
    if (e.key === "ArrowRight") nextChar();
    if (e.key === "ArrowLeft") prevChar();
  };

  window.addEventListener("keydown", handleKey);
  return () => window.removeEventListener("keydown", handleKey);
}, [charIndex]);

const handlers = useSwipeable({
  onSwipedLeft: nextChar,
  onSwipedRight: prevChar,
  preventScrollOnSwipe: true,
  trackMouse: true
});

return (
  <div className="quiz-container" {...handlers}>
    <h2>{currentAnime.anime}</h2>

    <motion.div
      key={charIndex}
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.4 }}
      className="card"
    >
      <img  className="img" src={currentChar.image} />
      <h3>{currentChar.name}</h3>
    </motion.div>

    <div className="controls">
      <button onClick={prevChar}>⬅ Prev</button>
      <button onClick={nextChar}>Next ➡</button>
    </div>

    <button className="select-btn" onClick={handleSelect}>
      Select ✅
    </button>

    <p>{charIndex + 1} / {characters.length}</p>
  </div>
);
}