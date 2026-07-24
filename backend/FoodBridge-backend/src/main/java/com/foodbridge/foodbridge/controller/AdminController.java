package com.foodbridge.foodbridge.controller;

import com.foodbridge.foodbridge.dto.AdminDashboardResponse;
import com.foodbridge.foodbridge.dto.NgoResponse;
import com.foodbridge.foodbridge.dto.UserResponse;
import com.foodbridge.foodbridge.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private AdminService adminService;

    // View All Users
    @GetMapping("/users")
    public List<UserResponse> getAllUsers() {
        return adminService.getAllUsers();
    }

    // View All NGOs
    @GetMapping("/ngos")
    public List<NgoResponse> getAllNgos() {
        return adminService.getAllNgos();
    }

    // Verify NGO
    @PutMapping("/ngos/{ngoId}/verify")
    public NgoResponse verifyNgo(@PathVariable Long ngoId) {
        return adminService.verifyNgo(ngoId);
    }

    // Admin Dashboard Statistics
    @GetMapping("/dashboard")
    public AdminDashboardResponse getDashboard() {
        return adminService.getDashboard();
    }
    // Delete NGO
    @DeleteMapping("/ngos/{ngoId}")
    public String deleteNgo(@PathVariable Long ngoId) {
        return adminService.deleteNgo(ngoId);
    }
    // Delete Donation
    @DeleteMapping("/donations/{donationId}")
    public String deleteDonation(@PathVariable Long donationId) {
        return adminService.deleteDonation(donationId);
    }
}