export default function GenderSelect({ setGender, setStep }) {
  return (
    <div className="center">
      <h2>Select Gender</h2>

      <button onClick={() => {
        setGender("male");
        setStep("anime");
      }}>
        Male
      </button>

      <button onClick={() => {
        setGender("female");
        setStep("anime");
      }}>
        Female
      </button>
    </div>
  );
}