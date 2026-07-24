package com.foodbridge.foodbridge.service;

import com.foodbridge.foodbridge.dto.FoodDonationRequest;
import com.foodbridge.foodbridge.dto.FoodDonationResponse;
import com.foodbridge.foodbridge.entity.FoodDonation;
import com.foodbridge.foodbridge.entity.FoodItem;
import com.foodbridge.foodbridge.entity.Ngo;
import com.foodbridge.foodbridge.entity.User;
import com.foodbridge.foodbridge.enums.FoodStatus;
import com.foodbridge.foodbridge.repository.FoodDonationRepository;
import com.foodbridge.foodbridge.repository.NgoRepository;
import com.foodbridge.foodbridge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class FoodDonationService {

    @Autowired
    private FoodDonationRepository foodDonationRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private NgoRepository ngoRepository;

    // ================= DONATE FOOD =================

    public FoodDonationResponse donateFood(FoodDonationRequest request) {

        User donor = userRepository.findById(request.getDonorId())
                .orElseThrow(() -> new RuntimeException("Donor not found"));

        FoodDonation donation = new FoodDonation();

        donation.setDonor(donor);
        donation.setEventName(request.getEventName());
        donation.setEstimatedServings(request.getEstimatedServings());
        donation.setWeight(request.getWeight());
        donation.setAddress(request.getAddress());
        donation.setContactNumber(request.getContactNumber());
        donation.setImagePath(request.getImageUrl());

        donation.setExpiryTime(request.getExpiryTime());
        donation.setNgoDeadline(request.getExpiryTime());

        donation.setStatus(FoodStatus.AVAILABLE);

        List<FoodItem> items = request.getFoodItems()
                .stream()
                .map(f -> {

                    FoodItem item = new FoodItem();

                    item.setFoodName(f.getFoodName());
                    item.setQuantity(f.getQuantity());
                    item.setUnit(f.getUnit());
                    item.setDonation(donation);

                    return item;

                }).collect(Collectors.toList());

        donation.setFoodItems(items);

        return convertToResponse(
                foodDonationRepository.save(donation));
    }

    // ================= ALL DONATIONS =================

    public List<FoodDonationResponse> getAllDonations() {

        return foodDonationRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());

    }

    // ================= DONOR =================

    public List<FoodDonationResponse> getDonationsByDonor(Long donorId) {

        return foodDonationRepository.findByDonorId(donorId)
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());

    }

    // ================= NGO =================

    public List<FoodDonationResponse> getAvailableDonations() {

        return foodDonationRepository.findByStatus(FoodStatus.AVAILABLE)
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());

    }

    public List<FoodDonationResponse> getReservationsByNgo(Long ngoId) {

        return foodDonationRepository.findByNgoId(ngoId)
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());

    }
    public List<FoodDonationResponse> getReservations(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Ngo ngo = ngoRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("NGO not found"));

        return foodDonationRepository.findByNgoId(ngo.getId())
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    public FoodDonationResponse reserveDonation(Long donationId, String email) {

        System.out.println("========== RESERVE API ==========");

        FoodDonation donation = foodDonationRepository.findById(donationId)
                .orElseThrow(() -> new RuntimeException("Donation not found"));

        System.out.println("Donation Status : " + donation.getStatus());

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        System.out.println("User ID : " + user.getId());

        Ngo ngo = ngoRepository.findByUserId(user.getId())
                .orElseThrow(() -> new RuntimeException("NGO not found"));

        System.out.println("NGO ID : " + ngo.getId());

        donation.setNgo(ngo);
        donation.setStatus(FoodStatus.RESERVED);

        System.out.println("Saving Donation...");

        FoodDonation saved = foodDonationRepository.save(donation);

        System.out.println("Saved Successfully");

        return convertToResponse(saved);
    }

    public FoodDonationResponse ngoPickupDonation(Long id) {

        FoodDonation donation = foodDonationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Donation not found"));

        if (donation.getStatus() != FoodStatus.RESERVED) {

            throw new RuntimeException("Donation must be RESERVED");

        }

        donation.setStatus(FoodStatus.NGO_PICKED_UP);

        return convertToResponse(foodDonationRepository.save(donation));

    }

    // ================= VOLUNTEER =================

    public List<FoodDonationResponse> getVolunteerPendingDonations() {

        return foodDonationRepository.findAll()
                .stream()
                .filter(d ->
                        d.getStatus() == FoodStatus.VOLUNTEER_PENDING ||
                                d.getStatus() == FoodStatus.VOLUNTEER_PICKED_UP)
                .map(this::convertToResponse)
                .collect(Collectors.toList());

    }

    public FoodDonationResponse volunteerPickupDonation(Long id) {

        FoodDonation donation = foodDonationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Donation not found"));

        if (donation.getStatus() != FoodStatus.VOLUNTEER_PENDING) {

            throw new RuntimeException("Donation not waiting for volunteer");

        }

        donation.setStatus(FoodStatus.VOLUNTEER_PICKED_UP);

        return convertToResponse(foodDonationRepository.save(donation));

    }

    // ================= DELIVERY =================
    public FoodDonationResponse deliverDonation(Long id) {

        FoodDonation donation = foodDonationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Donation not found"));

        System.out.println("Current Status: " + donation.getStatus());

        if (donation.getStatus() == FoodStatus.NGO_PICKED_UP) {

            donation.setStatus(FoodStatus.NGO_COMPLETED);

        } else if (donation.getStatus() == FoodStatus.VOLUNTEER_PICKED_UP) {

            donation.setStatus(FoodStatus.VOLUNTEER_COMPLETED);

        } else {

            throw new RuntimeException("Food must be picked up first");

        }

        FoodDonation saved = foodDonationRepository.save(donation);

        System.out.println("New Status: " + saved.getStatus());

        return convertToResponse(saved);
    }
    // ================= VOLUNTEER HISTORY =================
    public List<FoodDonationResponse> getVolunteerHistory() {

        return foodDonationRepository.findAll()
                .stream()
                .filter(d ->
                        d.getStatus() == FoodStatus.VOLUNTEER_COMPLETED)
                .map(this::convertToResponse)
                .collect(Collectors.toList());

    }
    // ================= AQUA FEED =================

    public List<FoodDonationResponse> getAquaFeedDonations() {

        return foodDonationRepository.findAll()
                .stream()
                .filter(d -> d.getStatus() == FoodStatus.AQUA_PENDING)
                .map(this::convertToResponse)
                .collect(Collectors.toList());

    }

    public FoodDonationResponse aquaPickup(Long id) {

        FoodDonation donation = foodDonationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Donation not found"));

        if (donation.getStatus() != FoodStatus.AQUA_PENDING) {

            throw new RuntimeException("Food is not waiting for Aqua Feed");

        }

        donation.setStatus(FoodStatus.AQUA_PICKED_UP);

        return convertToResponse(
                foodDonationRepository.save(donation));

    }

    public List<FoodDonationResponse> getAquaHistory() {

        return foodDonationRepository.findAll()
                .stream()
                .filter(d -> d.getStatus() == FoodStatus.AQUA_PICKED_UP)
                .map(this::convertToResponse)
                .collect(Collectors.toList());

    }

    // ================= COMPOST CENTER =================

    public List<FoodDonationResponse> getCompostDonations() {

        return foodDonationRepository.findAll()
                .stream()
                .filter(d -> d.getStatus() == FoodStatus.COMPOST_PENDING)
                .map(this::convertToResponse)
                .collect(Collectors.toList());

    }

    public FoodDonationResponse compostPickup(Long id) {

        FoodDonation donation = foodDonationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Donation not found"));

        if (donation.getStatus() != FoodStatus.COMPOST_PENDING) {

            throw new RuntimeException("Food is not waiting for Compost Center");

        }

        donation.setStatus(FoodStatus.COMPOST_PICKED_UP);

        return convertToResponse(
                foodDonationRepository.save(donation));

    }

    public List<FoodDonationResponse> getCompostHistory() {

        return foodDonationRepository.findAll()
                .stream()
                .filter(d -> d.getStatus() == FoodStatus.COMPOST_PICKED_UP)
                .map(this::convertToResponse)
                .collect(Collectors.toList());

    }
    // ================= CONVERT ENTITY TO DTO =================

    private FoodDonationResponse convertToResponse(FoodDonation donation) {

        FoodDonationResponse response = new FoodDonationResponse();

        response.setId(donation.getId());

        response.setEventName(donation.getEventName());

        String foodNames = donation.getFoodItems()
                .stream()
                .map(FoodItem::getFoodName)
                .collect(Collectors.joining(", "));

        response.setFoodItems(foodNames);

        response.setEstimatedServings(donation.getEstimatedServings());

        response.setWeight(donation.getWeight());

        response.setAddress(donation.getAddress());

        response.setContactNumber(donation.getContactNumber());

        response.setImageUrl(donation.getImagePath());

        response.setExpiryTime(donation.getExpiryTime());

        response.setNgoDeadline(donation.getNgoDeadline());

        response.setStatus(donation.getStatus().name());

        response.setCreatedAt(donation.getCreatedAt());

        if (donation.getDonor() != null) {

            response.setDonorId(donation.getDonor().getId());

            response.setDonorName(donation.getDonor().getFullName());

        }

        if (donation.getNgo() != null) {

            response.setNgoId(donation.getNgo().getId());

            response.setNgoName(donation.getNgo().getOrganizationName());

        }

        return response;
    }
    // ================= DELIVERED DONATIONS =================

    public List<FoodDonationResponse> getDeliveredDonations() {

        return foodDonationRepository.findAll()
                .stream()
                .filter(d ->
                        d.getStatus() == FoodStatus.NGO_COMPLETED ||
                                d.getStatus() == FoodStatus.VOLUNTEER_COMPLETED ||
                                d.getStatus() == FoodStatus.AQUA_PICKED_UP ||
                                d.getStatus() == FoodStatus.COMPOST_PICKED_UP)
                .map(this::convertToResponse)
                .collect(Collectors.toList());

    }

}