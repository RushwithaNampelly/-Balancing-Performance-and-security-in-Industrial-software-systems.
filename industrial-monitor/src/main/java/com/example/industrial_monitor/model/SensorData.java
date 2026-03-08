package com.example.industrial_monitor.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "sensor_data")
public class SensorData {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double temperature;
    private Double humidity;
    private Double coLevel;
    private Double noxLevel;
    private LocalDateTime timestamp;

    // getters & setters
    public Long getId() { return id; }

    public Double getTemperature() { return temperature; }
    public void setTemperature(Double temperature) { this.temperature = temperature; }

    public Double getHumidity() { return humidity; }
    public void setHumidity(Double humidity) { this.humidity = humidity; }

    public Double getCoLevel() { return coLevel; }
    public void setCoLevel(Double coLevel) { this.coLevel = coLevel; }

    public Double getNoxLevel() { return noxLevel; }
    public void setNoxLevel(Double noxLevel) { this.noxLevel = noxLevel; }

    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
}
