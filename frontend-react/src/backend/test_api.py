import requests

url = "http://127.0.0.1:5000/predict"

patient_data = {
    "age": 50,
    "sex": 1,
    "chest_pain_type": 2,
    "resting_bp_s": 130,
    "cholesterol": 220,
    "fasting_blood_sugar": 0,
    "resting_ecg": 1,
    "max_heart_rate": 150,
    "exercise_angina": 0,
    "oldpeak": 1.0,
    "st_slope": 2
}

response = requests.post(url, json=patient_data)

print("Status code:", response.status_code)
print("Prediction result:", response.text)