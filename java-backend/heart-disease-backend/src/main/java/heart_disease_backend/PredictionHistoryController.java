package heart_disease_backend;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/history")
@CrossOrigin(origins = "*")
public class PredictionHistoryController {

    private final PredictionHistoryRepository repository;

    public PredictionHistoryController(PredictionHistoryRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<PredictionHistory> getAllHistory() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public PredictionHistory getHistoryById(@PathVariable Long id) {
        return repository.findById(id).orElse(null);
    }
}
