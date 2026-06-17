export default function AnimeSelect({ animeData, setAnime, setStep }) {
  const animeList = animeData.male.map(a => a.anime);

  return (
    <div className="center">
      <h2>Select Anime</h2>

      {animeList.map((anime, index) => (
        <button key={index} onClick={() => {
          setAnime(anime);
          setStep("quiz");
        }}>
          {anime}
        </button>
      ))}
    </div>
  );
}