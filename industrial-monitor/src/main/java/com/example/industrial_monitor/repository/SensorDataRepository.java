package com.example.industrial_monitor.repository;

import com.example.industrial_monitor.model.SensorData;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SensorDataRepository extends JpaRepository<SensorData, Long> {

    List<SensorData> findTop10ByOrderByTimestampDesc();
}
