package com.example.industrial_monitor.services;

import org.springframework.stereotype.Service;

@Service
public class SecurityModeService {

    private SecurityMode currentMode = SecurityMode.BALANCED;

    public SecurityMode getMode() {
        return currentMode;
    }

    public void setMode(SecurityMode mode) {
        this.currentMode = mode;
    }
}
