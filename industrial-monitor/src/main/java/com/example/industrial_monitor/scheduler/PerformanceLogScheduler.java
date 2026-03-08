package com.example.industrial_monitor.scheduler;

import com.example.industrial_monitor.model.PerformanceLog;
import com.example.industrial_monitor.repository.PerformanceLogRepository;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.Random;

@Component
public class PerformanceLogScheduler {

    private final PerformanceLogRepository repo;
    private final Random random = new Random();

    public PerformanceLogScheduler(PerformanceLogRepository repo) {
        this.repo = repo;
    }

    // 🔁 Generate a log every 3 seconds
    @Scheduled(fixedRate = 3000)
    public void generateLog() {

        PerformanceLog log = new PerformanceLog();

        log.setApiName("/api/sensor/latest");
        log.setResponseTime(100L + random.nextInt(200)); // ✅ FIXED
        log.setSecurityMode("BALANCED");
        log.setTimestamp(LocalDateTime.now());

        repo.save(log);
    }
}
