package com.foodbridge.foodbridge.dto;

import lombok.Data;

@Data
public class UserResponse {

    private Long id;

    private String fullName;

    private String email;

    private String phoneNumber;

    private String role;

    private String organizationName;

    private String address;

    private String city;

    private String pincode;

    private Boolean isVerified;

    private Boolean isActive;
}