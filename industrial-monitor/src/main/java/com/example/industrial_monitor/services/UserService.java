package com.example.industrial_monitor.services;

import com.example.industrial_monitor.dto.ProfileUpdateRequest;
import com.example.industrial_monitor.model.Role;
import com.example.industrial_monitor.model.User;
import com.example.industrial_monitor.repository.UserRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // ✅ AUTO-CREATE ADMIN IF DB IS EMPTY
    @PostConstruct
    public void createAdminIfNotExists() {
        if (userRepository.count() == 0) {
            User admin = new User();
            admin.setEmail("admin@example.com");
            admin.setUsername("Admin");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ADMIN);
            userRepository.save(admin);
        }
    }

    // 🔐 ADMIN – REGISTER USER (FIXED)
    public User register(User user) {

        // ❌ DUPLICATE EMAIL CHECK
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        // ✅ DEFAULT ROLE (PREVENT NULL → 500)
        if (user.getRole() == null) {
            user.setRole(Role.OPERATOR); // default role
        }

        // 🔐 ENCODE PASSWORD
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        return userRepository.save(user);
    }

    // 🔐 ADMIN – FETCH USER BY EMAIL
    public User getByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }

    // 🔐 FETCH OWN PROFILE (JWT)
    public User getProfile(String email) {
        return getByEmail(email);
    }

    // 🔐 UPDATE OWN PROFILE (JWT)
    public User updateProfile(String email, ProfileUpdateRequest request) {

        User user = getByEmail(email);

        if (request.getUsername() != null) {
            user.setUsername(request.getUsername());
        }
        if (request.getPhone() != null) {
            user.setPhone(request.getPhone());
        }
        if (request.getDepartment() != null) {
            user.setDepartment(request.getDepartment());
        }
        if (request.getProfileImage() != null) {
            user.setProfileImage(request.getProfileImage());
        }
        if (user.getPassword() == null || user.getPassword().isBlank()) {
            throw new RuntimeException("Password is required");
        }

        return userRepository.save(user);
    }
}
