import html2canvas from "html2canvas";

export default function Result({ choices }) {
  // 👉 Count traits
  const traits = {};

  choices.forEach(choice => {
    choice.traits.forEach(trait => {
      traits[trait] = (traits[trait] || 0) + 1;
    });
  });

  // 👉 Get TOP 3 traits
  const topTraits = Object.entries(traits)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(t => t[0]);

  // 👉 Download result
  const download = () => {
    html2canvas(document.getElementById("result")).then(canvas => {
      const link = document.createElement("a");
      link.download = "anime-result.png";
      link.href = canvas.toDataURL();
      link.click();
    });
  };

  return (
    <div className="center" id="result">
      <h1>🔥 Your Personality</h1>

      {/* ✅ Multiple Traits */}
      <div className="traits">
        {topTraits.map((trait, i) => (
          <span key={i} className="trait">{trait}</span>
        ))}
      </div>

      {/* ✅ Selected Characters */}
      <h3>Your Characters</h3>
      <div className="characters">
        {choices.map((char, i) => (
          <div key={i} className="card">
            <img src={char.image} alt={char.name} />
            <p>{char.name}</p>
          </div>
        ))}
      </div>

      <button onClick={download}>Share 📸</button>
    </div>
  );
}