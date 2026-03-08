package com.example.industrial_monitor.Controller;

import com.example.industrial_monitor.model.SensorData;
import com.example.industrial_monitor.services.SensorDataService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/sensor")
@CrossOrigin(origins = "http://localhost:5173")
public class SensorController {

    private final SensorDataService service;

    public SensorController(SensorDataService service) {
        this.service = service;
    }

    // ✅ DASHBOARD API
    @GetMapping("/latest")
    public List<SensorData> getLatestValid() {
        return service.getLatestValid();
    }
    @GetMapping("/status")
    public Map<String, String> getStatus(@RequestParam double co) {
        if (co >= 4) return Map.of("level","CRITICAL","message","Dangerous CO level");
        if (co >= 2.5) return Map.of("level","WARNING","message","CO rising");
        return Map.of("level","SAFE","message","Air is safe");
    }


}
