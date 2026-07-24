package com.foodbridge.foodbridge.dto;

import lombok.Data;

@Data
public class AdminDashboardResponse {

    private Long totalUsers;
    private Long totalNGOs;
    private Long verifiedNGOs;

    private Long totalDonations;
    private Long availableDonations;
    private Long reservedDonations;
    private Long collectedDonations;
}