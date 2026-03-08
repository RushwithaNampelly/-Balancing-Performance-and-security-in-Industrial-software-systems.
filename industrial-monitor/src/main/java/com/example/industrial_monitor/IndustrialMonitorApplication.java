package com.example.industrial_monitor;


import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@EnableScheduling
@SpringBootApplication
public class IndustrialMonitorApplication {

	public static void main(String[] args) {
		SpringApplication.run(IndustrialMonitorApplication.class, args);
	}

}
