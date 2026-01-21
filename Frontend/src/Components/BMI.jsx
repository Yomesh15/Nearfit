import React, { useState } from "react";
import "../css/Homepage.css";

const BMI = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    if (!height || !weight) return;

    const heightInMeter = height / 100;
    const bmiValue = (weight / (heightInMeter * heightInMeter)).toFixed(1);

    setBmi(bmiValue);

    if (bmiValue < 18.5) setStatus("Underweight");
    else if (bmiValue < 25) setStatus("Normal");
    else if (bmiValue < 30) setStatus("Overweight");
    else setStatus("Obese");
  };

  return (
    <section className="bmi">
      <div className="bmi-header">
        <h2>BMI Calculator</h2>
        <p>
          Check your Body Mass Index to understand your body health better.
        </p>
      </div>

      <div className="bmi-container">
        <div className="bmi-form">
          <input
            type="number"
            placeholder="Height (cm)"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
          <input
            type="number"
            placeholder="Weight (kg)"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
          <button onClick={calculateBMI}>Calculate BMI</button>
        </div>

        <div className="bmi-result">
          <h3>Your Result</h3>
          {bmi ? (
            <>
              <p className="bmi-value">{bmi}</p>
              <span className={`bmi-status ${status.toLowerCase()}`}>
                {status}
              </span>
            </>
          ) : (
            <p className="bmi-placeholder">
              Enter height and weight to calculate BMI
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default BMI;
