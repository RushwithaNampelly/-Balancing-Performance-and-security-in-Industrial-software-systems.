package com.example.industrial_monitor.repository;

import com.example.industrial_monitor.model.PerformanceLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PerformanceLogRepository extends JpaRepository<PerformanceLog, Long> {
    List<PerformanceLog> findBySecurityMode(String securityMode);
}
