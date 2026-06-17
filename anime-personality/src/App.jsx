import { useState } from "react";
import Landing from "./components/Landing";
import GenderSelect from "./components/GenderSelect";
import AnimeSelect from "./components/AnimeSelect"; // 👈 add this
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import animeData from "./data";

function App() {
  const [step, setStep] = useState("landing");
  const [gender, setGender] = useState(null);
  const [anime, setAnime] = useState(null); // ✅ FIX
  const [choices, setChoices] = useState([]);

  return (
    <>
      {step === "landing" && <Landing setStep={setStep} />}

      {step === "gender" && (
        <GenderSelect setGender={setGender} setStep={setStep} />
      )}

      {/* ✅ NEW STEP */}
      {step === "anime" && (
        <AnimeSelect
          animeData={animeData}
          setAnime={setAnime}
          setStep={setStep}
        />
      )}

      {step === "quiz" && (
        <Quiz
          gender={gender}
          anime={anime}
          choices={choices}
          setChoices={setChoices}
          setStep={setStep}
        />
      )}

      {step === "result" && <Result choices={choices} />}
    </>
  );
}

export default App;