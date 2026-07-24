package com.foodbridge.foodbridge.controller;

import com.foodbridge.foodbridge.dto.FoodDonationResponse;
import com.foodbridge.foodbridge.dto.LoginRequest;
import com.foodbridge.foodbridge.dto.LoginResponse;
import com.foodbridge.foodbridge.dto.RegisterRequest;
import com.foodbridge.foodbridge.dto.UserResponse;
import com.foodbridge.foodbridge.service.FoodDonationService;
import com.foodbridge.foodbridge.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.foodbridge.foodbridge.dto.UpdateProfileRequest;
import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private FoodDonationService foodDonationService;

    @PostMapping("/register")
    public UserResponse register(@RequestBody RegisterRequest request) {
        return userService.registerUser(request);
    }

    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {
        return userService.login(request);
    }
    @GetMapping("/{id}")
    public UserResponse getProfile(@PathVariable Long id) {

        return userService.getProfile(id);

    }

    @PutMapping("/{id}")
    public UserResponse updateProfile(
            @PathVariable Long id,
            @RequestBody UpdateProfileRequest request) {

        return userService.updateProfile(id, request);

    }

    // Donor Dashboard
    @GetMapping("/{userId}/donations")
    public List<FoodDonationResponse> getMyDonations(@PathVariable Long userId) {

        return foodDonationService.getDonationsByDonor(userId);
    }
}