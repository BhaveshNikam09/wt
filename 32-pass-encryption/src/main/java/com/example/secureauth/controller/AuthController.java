package com.example.secureauth.controller;

import com.example.secureauth.dto.AuthResponse;
import com.example.secureauth.dto.LoginRequest;
import com.example.secureauth.dto.RegisterRequest;
import com.example.secureauth.model.User;
import com.example.secureauth.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST controller exposing authentication endpoints.
 * Task 5: Returns structured responses showing authentication results.
 */
@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private AuthService authService;

    /**
     * POST /api/auth/register
     * Accepts username, email, password — encrypts password and saves user.
     */
    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {
        AuthResponse response = authService.register(request);
        return response.isSuccess()
                ? ResponseEntity.ok(response)
                : ResponseEntity.badRequest().body(response);
    }

    /**
     * POST /api/auth/login
     * Accepts username, password — verifies against stored BCrypt hash.
     */
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return response.isSuccess()
                ? ResponseEntity.ok(response)
                : ResponseEntity.status(401).body(response);
    }

    /**
     * GET /api/auth/users
     * Returns all registered users (passwords shown as BCrypt hashes for demonstration).
     */
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(authService.getAllUsers());
    }
}
