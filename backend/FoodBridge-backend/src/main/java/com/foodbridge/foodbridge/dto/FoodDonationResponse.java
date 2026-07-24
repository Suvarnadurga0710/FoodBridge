package com.foodbridge.foodbridge.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class FoodDonationResponse {

    private Long id;

    private String eventName;

    private String foodItems;

    private Integer estimatedServings;

    private Double weight;

    private String address;

    private String contactNumber;

    private String imageUrl;

    private LocalDateTime expiryTime;

    private String status;

    private LocalDateTime createdAt;

    private LocalDateTime ngoDeadline;

    // Donor Details
    private Long donorId;

    private String donorName;

    // NGO Details
    private Long ngoId;

    private String ngoName;

}