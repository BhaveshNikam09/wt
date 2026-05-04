package com.example.loginguard.controller;

import com.example.loginguard.service.LoginAttemptService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
public class AuthApiController {

    private final LoginAttemptService loginAttemptService;

    public AuthApiController(LoginAttemptService loginAttemptService) {
        this.loginAttemptService = loginAttemptService;
    }

    @GetMapping("/api/lock-status")
    public ResponseEntity<Map<String, Object>> getLockStatus(@RequestParam String username) {
        Map<String, Object> response = new HashMap<>();
        
        boolean isLocked = loginAttemptService.isAccountLocked(username);
        response.put("locked", isLocked);
        
        if (isLocked) {
            response.put("remainingMinutes", loginAttemptService.getRemainingLockMinutes(username));
        } else {
            response.put("failedAttempts", loginAttemptService.getFailedAttempts(username));
            response.put("maxAttempts", loginAttemptService.getMaxFailedAttempts());
        }
        
        return ResponseEntity.ok(response);
    }
}
