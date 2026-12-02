import { useState } from "react";
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import "./App.css";
import { Link, useLocation } from "react-router-dom";
import History from "./History";
import { jsPDF } from "jspdf";

function Header() {
  return (
    <header>
      <h1>Heart Disease Prediction</h1>
      <p>
        An intelligent machine learning tool to assess heart disease risk based
        on patient health indicators.
      </p>
      <div className="navigation">
        <Link to="/history">View Prediction History</Link>
      </div>
    </header>
  );
}

function App() {
  const location = useLocation();

  if (location.pathname === "/history") {
    return <History />;
  }
  const [formData, setFormData] = useState({
    age: "",
    sex: "",
    chestPain: "",
    restingBP: "",
    cholesterol: "",
    fastingBS: "",
    restingECG: "",
    maxHeartRate: "",
    exerciseAngina: "",
    oldpeak: "",
    stSlope: "",
  });
  const [predictionResult, setPredictionResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setPredictionResult(null);
    setErrorMessage("");

    for (const key in formData) {
      if (formData[key] === "") {
        alert(`Please enter ${key}`);
        return;
      }
    }

    const patientData = {
      age: Number(formData.age),
      sex: Number(formData.sex),
      chest_pain_type: Number(formData.chestPain),
      resting_bp_s: Number(formData.restingBP),
      cholesterol: Number(formData.cholesterol),
      fasting_blood_sugar: Number(formData.fastingBS),
      resting_ecg: Number(formData.restingECG),
      max_heart_rate: Number(formData.maxHeartRate),
      exercise_angina: Number(formData.exerciseAngina),
      oldpeak: Number(formData.oldpeak),
      st_slope: Number(formData.stSlope),
    };

    setIsLoading(true);
    try {
      const response = await fetch(
        "https://heart-disease-java-backend.onrender.com/predict",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(patientData),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Prediction request failed.");
      }

      console.log("Prediction result:", result);
      if (result.prediction === 0 || result.prediction === 1) {
        setPredictionResult(result);
      } else {
        throw new Error("Invalid prediction received.");
      }
    } catch (error) {
      console.error("Error:", error);
      setErrorMessage(
        error.message || "Could not connect to the prediction API.",
      );
    } finally {
      setIsLoading(false);
    }
  };
  const downloadReport = () => {
    if (!predictionResult) return;

    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("Heart Disease Prediction Report", 20, 20);

    doc.setFontSize(12);
    doc.text(`Report Date: ${new Date().toLocaleString()}`, 20, 35);

    doc.text("Patient Details", 20, 50);

    const details = [
      ["Age", formData.age],
      ["Sex", formData.sex === "1" ? "Male" : "Female"],
      ["Chest Pain Type", formData.chestPain],
      ["Resting Blood Pressure", formData.restingBP],
      ["Cholesterol", formData.cholesterol],
      ["Fasting Blood Sugar", formData.fastingBS === "1" ? "Yes" : "No"],
      ["Resting ECG", formData.restingECG],
      ["Maximum Heart Rate", formData.maxHeartRate],
      ["Exercise Angina", formData.exerciseAngina === "1" ? "Yes" : "No"],
      ["Oldpeak", formData.oldpeak],
      ["ST Slope", formData.stSlope],
    ];

    let y = 65;

    details.forEach(([label, value]) => {
      doc.text(`${label}: ${value}`, 20, y);
      y += 10;
    });

    y += 10;
    doc.setFontSize(14);
    doc.text("Prediction Result", 20, y);

    y += 12;
    doc.setFontSize(12);

    const message =
      predictionResult.prediction === 1
        ? "Heart disease indicators detected."
        : "No heart disease indicators detected by the model.";

    doc.text(message, 20, y);

    y += 15;
    doc.setFontSize(10);
    doc.text(
      "Disclaimer: This report is for educational purposes only and is not a medical diagnosis.",
      20,
      y,
      { maxWidth: 170 },
    );

    doc.save("Heart_Disease_Prediction_Report.pdf");
  };
  return (
    <div>
      <Header />

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Age</label>
          <input
            type="number"
            value={formData.age}
            onChange={handleChange}
            name="age"
          />
        </div>
        <div className="form-group">
          <label>Sex</label>
          <select value={formData.sex} onChange={handleChange} name="sex">
            <option value="">Select</option>
            <option value="1">Male</option>
            <option value="0">Female</option>
          </select>
        </div>
        <div className="form-group">
          <label>Chest Pain Type</label>
          <select
            value={formData.chestPain}
            onChange={handleChange}
            name="chestPain"
          >
            <option value="">Select</option>
            <option value="0">Typical Angina</option>
            <option value="1">Atypical Angina</option>
            <option value="2">Non-anginal Pain</option>
            <option value="3">Asymptomatic</option>
          </select>
        </div>
        <div className="form-group">
          <label>Resting Blood Pressure</label>
          <input
            type="number"
            value={formData.restingBP}
            onChange={handleChange}
            name="restingBP"
          />
        </div>
        <div className="form-group">
          <label>Cholesterol</label>
          <input
            type="number"
            value={formData.cholesterol}
            onChange={handleChange}
            name="cholesterol"
          />
        </div>
        <div className="form-group">
          <label>Fasting Blood Sugar</label>
          <select
            value={formData.fastingBS}
            onChange={handleChange}
            name="fastingBS"
          >
            <option value="">Select</option>
            <option value="1">Yes</option>
            <option value="0">No</option>
          </select>
        </div>
        <div className="form-group">
          <label>Resting ECG</label>
          <select
            value={formData.restingECG}
            onChange={handleChange}
            name="restingECG"
          >
            <option value="">Select</option>
            <option value="0">Normal</option>
            <option value="1">ST-T Wave Abnormality</option>
            <option value="2">Left Ventricular Hypertrophy</option>
          </select>
        </div>
        <div className="form-group">
          <label>Maximum Heart Rate</label>
          <input
            type="number"
            value={formData.maxHeartRate}
            onChange={handleChange}
            name="maxHeartRate"
          />
        </div>
        <div className="form-group">
          <label>Exercise Angina</label>
          <select
            value={formData.exerciseAngina}
            onChange={handleChange}
            name="exerciseAngina"
          >
            <option value="">Select</option>
            <option value="1">Yes</option>
            <option value="0">No</option>
          </select>
        </div>
        <div className="form-group">
          <label>Oldpeak</label>
          <input
            type="number"
            step="0.1"
            value={formData.oldpeak}
            onChange={handleChange}
            name="oldpeak"
          />
        </div>
        <div className="form-group">
          <label>ST Slope</label>
          <select
            value={formData.stSlope}
            onChange={handleChange}
            name="stSlope"
          >
            <option value="">Select</option>
            <option value="0">Upsloping</option>
            <option value="1">Flat</option>
            <option value="2">Downsloping</option>
          </select>
        </div>
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Predicting..." : "Predict"}
        </button>{" "}
        <button
          type="button"
          className="reset-button"
          onClick={() => {
            setFormData({
              age: "",
              sex: "",
              chestPain: "",
              restingBP: "",
              cholesterol: "",
              fastingBS: "",
              restingECG: "",
              maxHeartRate: "",
              exerciseAngina: "",
              oldpeak: "",
              stSlope: "",
            });
            setPredictionResult(null);
            setErrorMessage("");
          }}
        >
          Reset Form
        </button>
        {predictionResult !== null && (
          <div
            className={`prediction-result ${
              predictionResult.prediction === 1 ? "high-risk" : "low-risk"
            }`}
          >
            <h2>Prediction Result</h2>

            {predictionResult.prediction === 1 ? (
              <p>
                Heart disease indicators detected. Please consult a qualified
                healthcare professional.
              </p>
            ) : (
              <p>
                No heart disease indicators detected by the model. This does not
                rule out heart disease.
              </p>
            )}
            <button type="button" onClick={downloadReport}>
              Download PDF Report
            </button>
          </div>
        )}
        {errorMessage && <div className="error-message">{errorMessage}</div>}
      </form>
      <div className="medical-disclaimer">
        <strong>Important Medical Disclaimer</strong>
        <p>
          This application is developed for educational and research purposes
          only. Its predictions are not a medical diagnosis and should not
          replace professional medical advice. Please consult a qualified
          healthcare professional for medical concerns.
        </p>
      </div>
    </div>
  );
}

export default App;
