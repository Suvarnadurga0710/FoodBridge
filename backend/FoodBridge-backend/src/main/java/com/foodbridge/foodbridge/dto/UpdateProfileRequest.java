package com.foodbridge.foodbridge.dto;

import lombok.Data;

@Data
public class UpdateProfileRequest {

    private String fullName;

    private String phoneNumber;

    private String organizationName;

    private String address;

    private String city;

    private String pincode;
}