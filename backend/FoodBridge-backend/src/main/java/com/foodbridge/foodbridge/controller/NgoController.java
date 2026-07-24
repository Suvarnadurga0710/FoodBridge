package com.foodbridge.foodbridge.controller;

import com.foodbridge.foodbridge.dto.FoodDonationResponse;
import com.foodbridge.foodbridge.dto.NgoRequest;
import com.foodbridge.foodbridge.dto.NgoResponse;
import com.foodbridge.foodbridge.service.FoodDonationService;
import com.foodbridge.foodbridge.service.NgoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.foodbridge.foodbridge.entity.Ngo;
import java.util.List;

@RestController
@RequestMapping("/api/ngos")
public class NgoController {

    @Autowired
    private NgoService ngoService;

    @Autowired
    private FoodDonationService foodDonationService;

    @PostMapping("/register")
    public NgoResponse registerNgo(@RequestBody NgoRequest request) {
        return ngoService.registerNgo(request);
    }

    @GetMapping
    public List<NgoResponse> getAllNgos() {
        return ngoService.getAllNgos();
    }

    @GetMapping("/{userId}/reservations")
    public List<FoodDonationResponse> getReservations(@PathVariable Long userId) {

        Ngo ngo = ngoService.getNgoByUserId(userId);

        return foodDonationService.getReservationsByNgo(ngo.getId());

    }
}