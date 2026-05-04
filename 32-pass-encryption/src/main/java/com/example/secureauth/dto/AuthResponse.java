package com.example.secureauth.dto;

/**
 * Unified response DTO for API responses.
 */
public class AuthResponse {
    private boolean success;
    private String message;
    private String username;
    private String hashedPassword;

    public AuthResponse() {}

    public AuthResponse(boolean success, String message, String username, String hashedPassword) {
        this.success = success;
        this.message = message;
        this.username = username;
        this.hashedPassword = hashedPassword;
    }

    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getHashedPassword() { return hashedPassword; }
    public void setHashedPassword(String hashedPassword) { this.hashedPassword = hashedPassword; }
}
