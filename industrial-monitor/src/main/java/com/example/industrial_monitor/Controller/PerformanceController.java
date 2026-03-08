package com.example.industrial_monitor.Controller;

import com.example.industrial_monitor.model.PerformanceLog;
import com.example.industrial_monitor.services.PerformanceService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/performance")
public class PerformanceController {

    private final PerformanceService service;

    public PerformanceController(PerformanceService service) {
        this.service = service;
    }

    // 🔹 All performance logs
    @GetMapping("/all")
    public List<PerformanceLog> getAll() {
        return service.getAllLogs();
    }

    // 🔹 Logs by security mode
    @GetMapping("/mode/{mode}")
    public List<PerformanceLog> getByMode(@PathVariable String mode) {
        return service.getByMode(mode);
    }
}
