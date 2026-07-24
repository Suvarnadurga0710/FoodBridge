package com.foodbridge.foodbridge.dto;

import com.foodbridge.foodbridge.enums.Role;
import lombok.Data;

@Data
public class RegisterRequest {

    private String fullName;

    private String email;

    private String password;

    private String phoneNumber;

    private Role role;

    private String organizationName;

    private String address;

    private String city;

    private String pincode;

}