package com.example.loginguard.service;

import com.example.loginguard.model.User;
import com.example.loginguard.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class LoginAttemptService {

    @Value("${app.security.max-failed-attempts}")
    private int maxFailedAttempts;

    @Value("${app.security.lock-duration-minutes}")
    private int lockDurationMinutes;

    private final UserRepository userRepository;

    public LoginAttemptService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    /**
     * Called on a successful login — resets counters.
     */
    @Transactional
    public void loginSucceeded(String username) {
        userRepository.findByUsername(username).ifPresent(user -> {
            user.setFailedAttempts(0);
            user.setLocked(false);
            user.setLockTime(null);
            userRepository.save(user);
        });
    }

    /**
     * Called on a failed login — increments counter and locks if threshold hit.
     */
    @Transactional
    public void loginFailed(String username) {
        Optional<User> opt = userRepository.findByUsername(username);
        if (opt.isEmpty()) return;

        User user = opt.get();
        int newCount = user.getFailedAttempts() + 1;
        user.setFailedAttempts(newCount);

        if (newCount >= maxFailedAttempts) {
            user.setLocked(true);
            user.setLockTime(LocalDateTime.now());
        }

        userRepository.save(user);
    }

    /**
     * Returns true if the account is still locked (within lock window).
     * Auto-unlocks if lock duration has passed.
     */
    @Transactional
    public boolean isAccountLocked(String username) {
        Optional<User> opt = userRepository.findByUsername(username);
        if (opt.isEmpty()) return false;

        User user = opt.get();
        if (!user.isLocked()) return false;

        // Auto-unlock if lock window has passed
        if (user.getLockTime() != null &&
                user.getLockTime().plusMinutes(lockDurationMinutes).isBefore(LocalDateTime.now())) {
            user.setLocked(false);
            user.setFailedAttempts(0);
            user.setLockTime(null);
            userRepository.save(user);
            return false;
        }
        return true;
    }

    /**
     * Returns remaining minutes until account unlocks, or 0 if not locked.
     */
    public long getRemainingLockMinutes(String username) {
        Optional<User> opt = userRepository.findByUsername(username);
        if (opt.isEmpty()) return 0;
        User user = opt.get();
        if (!user.isLocked() || user.getLockTime() == null) return 0;

        LocalDateTime unlockTime = user.getLockTime().plusMinutes(lockDurationMinutes);
        long remaining = java.time.Duration.between(LocalDateTime.now(), unlockTime).toMinutes();
        return Math.max(0, remaining + 1); // +1 for partial minute display
    }

    public int getFailedAttempts(String username) {
        return userRepository.findByUsername(username)
                .map(User::getFailedAttempts)
                .orElse(0);
    }

    public int getMaxFailedAttempts() {
        return maxFailedAttempts;
    }
}
