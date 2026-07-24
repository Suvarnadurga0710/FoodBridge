package com.foodbridge.foodbridge.dto;

import lombok.Data;

@Data
public class NgoResponse {

    private Long id;

    private String organizationName;

    private String contactPerson;

    private String email;

    private String phoneNumber;

    private String address;

    private String city;

    private String pincode;

    private Boolean isVerified;
}