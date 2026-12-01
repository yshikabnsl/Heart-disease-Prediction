from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)

# Load the trained model and scaler
model = joblib.load("knn_model.pkl")
scaler = joblib.load("scaler.pkl")


@app.route("/")
def home():
    return "Heart Disease Prediction API is running!"


@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()

    features = [
        data["age"],
        data["sex"],
        data["chest_pain_type"],
        data["resting_bp_s"],
        data["cholesterol"],
        data["fasting_blood_sugar"],
        data["resting_ecg"],
        data["max_heart_rate"],
        data["exercise_angina"],
        data["oldpeak"],
        data["st_slope"]
    ]

    features = np.array(features).reshape(1, -1)

    scaled_features = scaler.transform(features)

    prediction = model.predict(scaled_features)[0]

    return jsonify({
        "prediction": int(prediction),
        "message": (
            "Heart disease indicators detected."
            if prediction == 1
            else "Heart disease indicators not detected."
        )
    })


if __name__ == "__main__":
    app.run(debug=True)