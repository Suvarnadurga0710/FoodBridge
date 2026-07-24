package com.foodbridge.foodbridge.entity;
import com.foodbridge.foodbridge.enums.Role;
import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@Data
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fullName;

    @Column(unique = true, nullable = false)
    private String email;

    private String password;

    private String phoneNumber;

    @Enumerated(EnumType.STRING)
    private Role role;

    private String organizationName;

    private String address;

    private String city;

    private String pincode;

    private Boolean isVerified = false;

    private Boolean isActive = true;

    private LocalDateTime createdAt = LocalDateTime.now();

}