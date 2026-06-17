export default function Landing({ setStep }) {
  return (
    <div className="center">
      <h1>🔥 Anime Personality</h1>
      <button onClick={() => setStep("gender")}>
        Start 🚀
      </button>
    </div>
  );
}