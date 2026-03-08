package com.example.industrial_monitor.Controller;

import com.example.industrial_monitor.dto.ProfileUpdateRequest;
import com.example.industrial_monitor.model.User;
import com.example.industrial_monitor.services.UserService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "http://localhost:5173")
public class ProfileController {

    private final UserService userService;

    public ProfileController(UserService userService) {
        this.userService = userService;
    }

    // ✅ GET LOGGED-IN USER PROFILE (JWT BASED)
    @GetMapping
    public User getProfile(Authentication authentication) {
        String email = authentication.getName(); // extracted from JWT
        return userService.getProfile(email);
    }

    // ✅ UPDATE LOGGED-IN USER PROFILE (JWT BASED)
    @PutMapping
    public User updateProfile(
            Authentication authentication,
            @RequestBody ProfileUpdateRequest request) {

        String email = authentication.getName(); // extracted from JWT
        return userService.updateProfile(email, request);
    }
}
