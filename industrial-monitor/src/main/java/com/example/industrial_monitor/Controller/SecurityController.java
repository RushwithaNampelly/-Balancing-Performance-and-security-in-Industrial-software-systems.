package com.example.industrial_monitor.Controller;

import com.example.industrial_monitor.services.SecurityMode;
import com.example.industrial_monitor.services.SecurityModeService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/security")
@CrossOrigin(origins = "http://localhost:5173")
public class SecurityController {

    private final SecurityModeService securityModeService;

    public SecurityController(SecurityModeService securityModeService) {
        this.securityModeService = securityModeService;
    }

    // ADMIN ONLY
    @PostMapping("/mode/{mode}")
    public String changeMode(@PathVariable String mode) {
        securityModeService.setMode(
                SecurityMode.valueOf(mode.toUpperCase())
        );
        return "Security mode set to " + mode;
    }

    @GetMapping("/mode")
    public SecurityMode getMode() {
        return securityModeService.getMode();
    }
}
