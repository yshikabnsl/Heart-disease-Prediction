package heart_disease_backend;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "prediction_history")
public class PredictionHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;

    public int age;
    public int sex;

    @Column(name = "chest_pain_type")
    public int chestPainType;

    @Column(name = "resting_bp_s")
    public int restingBpS;

    public int cholesterol;

    @Column(name = "fasting_blood_sugar")
    public int fastingBloodSugar;

    @Column(name = "resting_ecg")
    public int restingEcg;

    @Column(name = "max_heart_rate")
    public int maxHeartRate;

    @Column(name = "exercise_angina")
    public int exerciseAngina;

    public double oldpeak;

    @Column(name = "st_slope")
    public int stSlope;

    public int prediction;

    @Column(name = "result_message")
    public String resultMessage;

    @Column(name = "created_at", insertable = false, updatable = false)
    public LocalDateTime createdAt;
}
