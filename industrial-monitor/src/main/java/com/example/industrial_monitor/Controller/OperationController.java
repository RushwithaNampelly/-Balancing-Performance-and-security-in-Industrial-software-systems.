package com.example.industrial_monitor.Controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/operations")
public class OperationController {

    @PreAuthorize("hasAnyRole('ADMIN','OPERATOR')")
    @GetMapping("/status")
    public String systemStatus() {
        return "Admin & Operator access";
    }
}

