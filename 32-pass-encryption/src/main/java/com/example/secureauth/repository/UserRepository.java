package com.example.secureauth.repository;

import com.example.secureauth.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository interface for User entity.
 * Extends JpaRepository to gain standard CRUD operations automatically.
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /**
     * Find a user by their username for login lookup.
     */
    Optional<User> findByUsername(String username);

    /**
     * Check if a username is already taken during registration.
     */
    boolean existsByUsername(String username);
}
