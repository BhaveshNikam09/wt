package com.example.loginguard.security;

import com.example.loginguard.service.LoginAttemptService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationFailureHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
public class CustomAuthFailureHandler extends SimpleUrlAuthenticationFailureHandler {

    private final LoginAttemptService loginAttemptService;

    public CustomAuthFailureHandler(LoginAttemptService loginAttemptService) {
        this.loginAttemptService = loginAttemptService;
        setDefaultFailureUrl("/login?error");
    }

    @Override
    public void onAuthenticationFailure(HttpServletRequest request,
                                        HttpServletResponse response,
                                        AuthenticationException exception) throws IOException, jakarta.servlet.ServletException {
        String username = request.getParameter("username");

        if (username != null && !username.isBlank()) {
            // If account is already locked, don't count further
            if (!loginAttemptService.isAccountLocked(username)) {
                loginAttemptService.loginFailed(username);
            }
        }

        // Check if the account just became locked (or was already locked)
        if (username != null && loginAttemptService.isAccountLocked(username)) {
            getRedirectStrategy().sendRedirect(request, response, "/login?locked");
        } else {
            super.onAuthenticationFailure(request, response, exception);
        }
    }
}
