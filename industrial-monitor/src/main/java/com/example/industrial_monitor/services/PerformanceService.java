package com.example.industrial_monitor.services;

import com.example.industrial_monitor.model.PerformanceLog;
import com.example.industrial_monitor.repository.PerformanceLogRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PerformanceService {

    private final PerformanceLogRepository repo;

    public PerformanceService(PerformanceLogRepository repo) {
        this.repo = repo;
    }

    public PerformanceLog save(PerformanceLog log) {
        return repo.save(log);
    }

    public List<PerformanceLog> getAllLogs() {
        return repo.findAll();
    }

    public List<PerformanceLog> getByMode(String mode) {
        return repo.findBySecurityMode(mode);
    }
}
