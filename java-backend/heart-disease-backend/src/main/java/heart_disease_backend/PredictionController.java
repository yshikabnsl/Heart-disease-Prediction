package heart_disease_backend;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@RestController
@CrossOrigin(origins = "*")
public class PredictionController {

    @Value("${ml.service.url:http://localhost:5000}")
    private String mlServiceUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    private final PredictionHistoryRepository repository;

    public PredictionController(PredictionHistoryRepository repository) {
        this.repository = repository;
    }

    @PostMapping("/predict")
    public ResponseEntity<Map<String, Object>> predict(
            @RequestBody Map<String, Object> patientData) {

        Map<String, Object> result = restTemplate.postForObject(
                mlServiceUrl + "/predict",
                patientData,
                Map.class
        );

        PredictionHistory history = new PredictionHistory();

        history.age = ((Number) patientData.get("age")).intValue();
        history.sex = ((Number) patientData.get("sex")).intValue();
        history.chestPainType = ((Number) patientData.get("chest_pain_type")).intValue();
        history.restingBpS = ((Number) patientData.get("resting_bp_s")).intValue();
        history.cholesterol = ((Number) patientData.get("cholesterol")).intValue();
        history.fastingBloodSugar = ((Number) patientData.get("fasting_blood_sugar")).intValue();
        history.restingEcg = ((Number) patientData.get("resting_ecg")).intValue();
        history.maxHeartRate = ((Number) patientData.get("max_heart_rate")).intValue();
        history.exerciseAngina = ((Number) patientData.get("exercise_angina")).intValue();
        history.oldpeak = ((Number) patientData.get("oldpeak")).doubleValue();
        history.stSlope = ((Number) patientData.get("st_slope")).intValue();

        history.prediction = ((Number) result.get("prediction")).intValue();
        history.resultMessage = (String) result.get("message");

        PredictionHistory savedHistory = repository.save(history);

        result.put("historyId", savedHistory.id);

        return ResponseEntity.ok(result);
    }

    @GetMapping("/")
    public String home() {
        return "Heart Disease Prediction Java Backend is running!";
    }
}

