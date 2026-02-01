import "./index.css";
import { images } from "./messages";

function App() {
  const day = 1;
  const imageSrc = images?.[day];

  return (
    <div className="container">
      <div className="card">
        {imageSrc && (
          <img
            src={imageSrc}
            alt="Daily reminder"
            style={{
              width: "100%",
              borderRadius: "16px",
              marginBottom: "16px",
            }}
          />
        )}

        <p style={{ color: "#B8B5E5", fontWeight: 500 }}>
          Day {day} of 25
        </p>

        <h2>You’ve lived 25 years.</h2>

        <p>
          And somehow, through everything, you’re still here.
          Still trying. Still growing.
        </p>

        <p>
          That alone says more about you than you realize.
        </p>
      </div>
    </div>
  );
}

export default App;
