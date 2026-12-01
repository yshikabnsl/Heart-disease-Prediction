
import os
import joblib
import numpy as np

from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

model = joblib.load(os.path.join(BASE_DIR, "knn_model.pkl"))
scaler = joblib.load(os.path.join(BASE_DIR, "scaler.pkl"))


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Heart Disease ML Service is running!"
    })


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        required_features = [
            "age",
            "sex",
            "chest_pain_type",
            "resting_bp_s",
            "cholesterol",
            "fasting_blood_sugar",
            "resting_ecg",
            "max_heart_rate",
            "exercise_angina",
            "oldpeak",
            "st_slope"
        ]

        if not data:
            return jsonify({"error": "Request body is required"}), 400

        missing = [key for key in required_features if key not in data]

        if missing:
            return jsonify({
                "error": "Missing required fields",
                "fields": missing
            }), 400

        features = [float(data[key]) for key in required_features]

        features = np.array(features).reshape(1, -1)

        scaled_features = scaler.transform(features)

        prediction = int(model.predict(scaled_features)[0])

        return jsonify({
            "prediction": prediction,
            "message": (
                "Heart disease indicators detected."
                if prediction == 1
                else "Heart disease indicators not detected."
            )
        })

    except (ValueError, TypeError):
        return jsonify({"error": "Invalid input values"}), 400

    except Exception:
        app.logger.exception("Prediction failed")
        return jsonify({"error": "Internal prediction error"}), 500


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)
