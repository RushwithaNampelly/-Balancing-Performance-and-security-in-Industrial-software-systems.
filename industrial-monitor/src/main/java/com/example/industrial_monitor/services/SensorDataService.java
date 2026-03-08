package com.example.industrial_monitor.services;

import com.example.industrial_monitor.model.SensorData;
import com.example.industrial_monitor.repository.SensorDataRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SensorDataService {

    private final SensorDataRepository repo;

    public SensorDataService(SensorDataRepository repo) {
        this.repo = repo;
    }

    public List<SensorData> getLatestValid() {
        return repo.findTop10ByOrderByTimestampDesc()
                .stream()
                .filter(d ->
                        d.getTemperature() != null ||
                                d.getHumidity() != null ||
                                d.getCoLevel() != null ||
                                d.getNoxLevel() != null
                )
                .toList();
    }
}

