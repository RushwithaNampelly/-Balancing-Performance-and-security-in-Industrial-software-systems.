package com.example.industrial_monitor.Controller;

import com.example.industrial_monitor.model.User;
import com.example.industrial_monitor.services.UserService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserService service;

    public UserController(UserService service) {
        this.service = service;
    }

    // 🔐 ADMIN ONLY – CREATE USER
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/add")
    public User register(@RequestBody User user) {
        return service.register(user);
    }

    // 🔐 ADMIN ONLY – FETCH USER
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/{email}")
    public User getUser(@PathVariable String email) {
        return service.getByEmail(email);
    }
}
