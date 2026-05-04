package com.example.loginguard.controller;

import com.example.loginguard.service.LoginAttemptService;
import com.example.loginguard.service.UserService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.security.core.Authentication;

import java.security.Principal;

@Controller
public class WebController {

    private final UserService userService;
    private final LoginAttemptService loginAttemptService;

    public WebController(UserService userService, LoginAttemptService loginAttemptService) {
        this.userService = userService;
        this.loginAttemptService = loginAttemptService;
    }

    @GetMapping("/")
    public String index() {
        return "redirect:/login";
    }

    @GetMapping("/login")
    public String login(
            @RequestParam(value = "error", required = false) String error,
            @RequestParam(value = "locked", required = false) String locked,
            @RequestParam(value = "logout", required = false) String logout,
            @RequestParam(value = "registered", required = false) String registered,
            @RequestParam(value = "username", required = false) String username,
            Model model) {

        if (error != null) {
            model.addAttribute("error", "Invalid username or password.");
            if (username != null && !username.isBlank()) {
                int attempts = loginAttemptService.getFailedAttempts(username);
                int max = loginAttemptService.getMaxFailedAttempts();
                if (attempts > 0 && attempts < max) {
                    model.addAttribute("warning", "Failed attempts: " + attempts + " / " + max);
                }
            }
        }
        
        if (locked != null) {
             long remaining = 0;
             if (username != null && !username.isBlank()) {
                 remaining = loginAttemptService.getRemainingLockMinutes(username);
             }
             String msg = "Your account has been locked due to too many failed login attempts.";
             if (remaining > 0) {
                 msg += " Please try again in " + remaining + " minute(s).";
             }
             model.addAttribute("lockedMsg", msg);
        }

        if (logout != null) {
            model.addAttribute("logout", "You have been successfully logged out.");
        }
        
        if (registered != null) {
            model.addAttribute("success", "Registration successful! You can now login.");
        }

        return "login";
    }

    @GetMapping("/register")
    public String register() {
        return "register";
    }

    @PostMapping("/register")
    public String doRegister(
            @RequestParam String username,
            @RequestParam String email,
            @RequestParam String password,
            Model model) {

        if (userService.usernameExists(username)) {
            model.addAttribute("error", "Username already exists.");
            return "register";
        }

        userService.register(username, email, password);
        return "redirect:/login?registered";
    }

    @GetMapping("/dashboard")
    public String dashboard(Principal principal, Model model) {
        if (principal == null) {
            return "redirect:/login";
        }
        model.addAttribute("username", principal.getName());
        return "dashboard";
    }
}
