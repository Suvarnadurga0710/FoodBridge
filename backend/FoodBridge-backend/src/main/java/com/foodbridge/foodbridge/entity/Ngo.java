package com.foodbridge.foodbridge.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "ngos")
public class Ngo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String organizationName;

    private String contactPerson;

    @Column(unique = true)
    private String email;

    private String phoneNumber;

    private String address;

    private String city;

    private String pincode;

    private Boolean isVerified = false;

    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;
}