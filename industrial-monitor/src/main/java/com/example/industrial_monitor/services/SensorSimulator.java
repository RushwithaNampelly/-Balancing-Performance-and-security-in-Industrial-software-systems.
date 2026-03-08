package com.example.industrial_monitor.services;

import com.example.industrial_monitor.model.SensorData;
import com.example.industrial_monitor.repository.SensorDataRepository;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Service
public class SensorSimulator {

    private final SensorDataRepository repo;
    private final List<String[]> rows = new ArrayList<>();
    private int index = 1; // skip header

    public SensorSimulator(SensorDataRepository repo) {
        this.repo = repo;
        loadCSV();
    }

    // ✅ LOAD CSV SAFELY
    private void loadCSV() {
        try {
            var is = getClass()
                    .getClassLoader()
                    .getResourceAsStream("AirQualityUCI.csv");

            if (is == null) {
                System.out.println("❌ CSV FILE NOT FOUND (place it in src/main/resources)");
                return;
            }

            BufferedReader br = new BufferedReader(new InputStreamReader(is));
            String line;

            while ((line = br.readLine()) != null) {
                rows.add(line.split(","));
            }

            System.out.println("✅ CSV Loaded rows = " + rows.size());

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    // ✅ RUNS EVERY 3 SECONDS
    @Scheduled(fixedRate = 3000)
    public void simulateSensorData() {

        System.out.println("🔥 SCHEDULER RUNNING | rows=" + rows.size() + " | index=" + index);

        if (rows.isEmpty()) {
            System.out.println("❌ NO CSV ROWS LOADED");
            return;
        }

        if (index >= rows.size()) index = 1;

        String[] r = rows.get(index++);
        System.out.println("RAW ROW → " + Arrays.toString(r));

        // ✅ CORRECT AIRQUALITYUCI COLUMNS
        Double co   = parse(r, 2);   // CO(GT)
        Double nox  = parse(r, 7);   // NOx(GT)
        Double temp = parse(r, 12);  // Temperature (T)
        Double hum  = parse(r, 13);  // Humidity (RH)

        System.out.println(
                "PARSED → CO=" + co +
                        ", NOx=" + nox +
                        ", T=" + temp +
                        ", RH=" + hum
        );

        // 🚫 SKIP FULLY INVALID ROWS
        if (co == null && nox == null && temp == null && hum == null) {
            System.out.println("⚠ SKIPPED NULL ROW");
            return;
        }

        SensorData data = new SensorData();
        data.setCoLevel(co);
        data.setNoxLevel(nox);
        data.setTemperature(temp);
        data.setHumidity(hum);
        data.setTimestamp(LocalDateTime.now());

        repo.save(data);

        System.out.println("✅ INSERTED INTO DB");
    }

    // ✅ SAFE PARSER
    private Double parse(String[] r, int i) {
        if (i >= r.length) return null;
        String v = r[i].trim();
        if (v.isEmpty() || v.equals("-200")) return null;
        return Double.parseDouble(v.replace(",", "."));
    }
}
