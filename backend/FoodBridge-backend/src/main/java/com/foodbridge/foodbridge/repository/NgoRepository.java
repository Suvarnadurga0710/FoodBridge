package com.foodbridge.foodbridge.repository;

import com.foodbridge.foodbridge.entity.Ngo;
import com.foodbridge.foodbridge.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface NgoRepository extends JpaRepository<Ngo, Long> {

    boolean existsByEmail(String email);

    long countByIsVerified(Boolean isVerified);

    // Find NGO using User ID
    Optional<Ngo> findByUserId(Long userId);

    // Find NGO using User entity (optional, useful for future)
    Optional<Ngo> findByUser(User user);

}