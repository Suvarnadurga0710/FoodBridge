package com.foodbridge.foodbridge.controller;

import com.foodbridge.foodbridge.dto.FoodDonationRequest;
import com.foodbridge.foodbridge.dto.FoodDonationResponse;
import com.foodbridge.foodbridge.service.FoodDonationService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import org.springframework.security.core.Authentication;
import com.foodbridge.foodbridge.entity.Ngo;
import com.foodbridge.foodbridge.service.NgoService;
@RestController
@RequestMapping("/api/donations")
public class FoodDonationController {

    @Autowired
    private FoodDonationService foodDonationService;

    // Donate Food
    @PostMapping
    public FoodDonationResponse donateFood(
            @Valid @RequestBody FoodDonationRequest request) {

        return foodDonationService.donateFood(request);
    }

    // View All Donations
    @GetMapping
    public List<FoodDonationResponse> getAllDonations() {
        return foodDonationService.getAllDonations();
    }
    // Donor - View My Donations
    @GetMapping("/donor/{donorId}")
    public List<FoodDonationResponse> getDonationsByDonor(
            @PathVariable Long donorId) {

        return foodDonationService.getDonationsByDonor(donorId);

    }
    @GetMapping("/ngo")
    public List<FoodDonationResponse> getReservations(Authentication authentication) {

        return foodDonationService.getReservations(authentication.getName());

    }
    @Autowired
    private NgoService ngoService;
    @GetMapping("/available")
    public List<FoodDonationResponse> getAvailableDonations() {

        return foodDonationService.getAvailableDonations();

    }
    // Volunteer - View Pending Donations
    @GetMapping("/volunteer-pending")
    public List<FoodDonationResponse> getVolunteerPendingDonations() {

        return foodDonationService.getVolunteerPendingDonations();

    }
    // Volunteer - History
    @GetMapping("/volunteer-history")
    public List<FoodDonationResponse> getVolunteerHistory() {

        return foodDonationService.getVolunteerHistory();

    }
    // Resource Center - Delivered Food
    @GetMapping("/delivered")
    public List<FoodDonationResponse> getDeliveredDonations() {

        return foodDonationService.getDeliveredDonations();

    }

    // Resource Center - History

    // Aqua Feed Dashboard
    @GetMapping("/aqua")
    public List<FoodDonationResponse> getAquaFeedDonations() {

        return foodDonationService.getAquaFeedDonations();

    }

    // Compost Center Dashboard
    @GetMapping("/compost")
    public List<FoodDonationResponse> getCompostDonations() {

        return foodDonationService.getCompostDonations();

    }
    // Test API
    @GetMapping("/test")
    public String test() {
        return "Food Donation Controller Working";
    }

    // NGO Reserves Donation
    @PutMapping("/{donationId}/reserve")
    public FoodDonationResponse reserveDonation(
            @PathVariable Long donationId,
            Authentication authentication) {

        return foodDonationService.reserveDonation(
                donationId,
                authentication.getName()
        );
    }

    // Volunteer Picks Up Food
    // NGO Picks Up Reserved Food
    @PutMapping("/{id}/ngo-pickup")
    public FoodDonationResponse ngoPickupDonation(@PathVariable Long id) {

        return foodDonationService.ngoPickupDonation(id);
    }
    // Volunteer Picks Up Food After NGO Timeout
    @PutMapping("/{id}/volunteer-pickup")
    public FoodDonationResponse volunteerPickupDonation(
            @PathVariable Long id) {

        return foodDonationService.volunteerPickupDonation(id);
    }
    // Volunteer Delivers Food
    @PutMapping("/{id}/deliver")
    public FoodDonationResponse deliverDonation(@PathVariable Long id) {
        return foodDonationService.deliverDonation(id);
    }
    // Aqua Dashboard

    // Aqua Accept Pickup
    @PutMapping("/{id}/aqua-pickup")
    public FoodDonationResponse aquaPickup(@PathVariable Long id) {

        return foodDonationService.aquaPickup(id);
    }
    @GetMapping("/aqua-history")
    public List<FoodDonationResponse> getAquaHistory() {

        return foodDonationService.getAquaHistory();
    }

    // Compost Accept Pickup
    @PutMapping("/{id}/compost-pickup")
    public FoodDonationResponse compostPickup(@PathVariable Long id) {

        return foodDonationService.compostPickup(id);
    }
    @GetMapping("/compost-history")
    public List<FoodDonationResponse> getCompostHistory() {

        return foodDonationService.getCompostHistory();

    }

}