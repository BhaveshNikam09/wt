package com.example.secureauth.service;

import com.example.secureauth.dto.AuthResponse;
import com.example.secureauth.dto.LoginRequest;
import com.example.secureauth.dto.RegisterRequest;
import com.example.secureauth.model.User;
import com.example.secureauth.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

/**
 * Service layer handling all user authentication business logic.
 */
@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    /**
     * Task 1 & 2: BCryptPasswordEncoder is injected here.
     * It is used to encode passwords before saving and to verify on login.
     */
    @Autowired
    private PasswordEncoder passwordEncoder;

    /**
     * Task 2: Register a new user — password is encrypted with BCrypt before storage.
     */
    public AuthResponse register(RegisterRequest request) {
        // Check if username is already taken
        if (userRepository.existsByUsername(request.getUsername())) {
            return new AuthResponse(false, "Username already exists. Please choose another.", null, null);
        }

        // Encode the raw password using BCrypt
        String encodedPassword = passwordEncoder.encode(request.getPassword());

        // Create and persist the user with the hashed password
        User user = new User(request.getUsername(), request.getEmail(), encodedPassword);
        userRepository.save(user);

        return new AuthResponse(true,
                "User registered successfully! Password has been securely encrypted.",
                user.getUsername(),
                encodedPassword);
    }

    /**
     * Task 3 & 4: Authenticate user — verifies provided password against stored BCrypt hash.
     */
    public AuthResponse login(LoginRequest request) {
        Optional<User> userOptional = userRepository.findByUsername(request.getUsername());

        if (userOptional.isEmpty()) {
            return new AuthResponse(false, "User not found. Please register first.", null, null);
        }

        User user = userOptional.get();

        /**
         * Task 4: passwordEncoder.matches() compares raw input with the stored BCrypt hash.
         * BCrypt internally handles salt extraction — the same plain text always returns true
         * when matched against the correct hash.
         */
        boolean passwordMatches = passwordEncoder.matches(request.getPassword(), user.getPassword());

        if (passwordMatches) {
            return new AuthResponse(true,
                    "Authentication successful! Welcome back, " + user.getUsername() + ".",
                    user.getUsername(),
                    user.getPassword());
        } else {
            return new AuthResponse(false,
                    "Authentication failed. Incorrect password.",
                    user.getUsername(),
                    null);
        }
    }

    /**
     * Retrieve all users (for display/admin purposes — passwords shown as hashed).
     */
    public java.util.List<User> getAllUsers() {
        return userRepository.findAll();
    }
}
