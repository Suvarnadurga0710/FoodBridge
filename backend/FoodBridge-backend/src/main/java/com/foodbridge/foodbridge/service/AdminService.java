package com.foodbridge.foodbridge.service;

import com.foodbridge.foodbridge.dto.AdminDashboardResponse;
import com.foodbridge.foodbridge.dto.NgoResponse;
import com.foodbridge.foodbridge.dto.UserResponse;
import com.foodbridge.foodbridge.entity.FoodDonation;
import com.foodbridge.foodbridge.entity.Ngo;
import com.foodbridge.foodbridge.entity.User;
import com.foodbridge.foodbridge.enums.FoodStatus;
import com.foodbridge.foodbridge.repository.FoodDonationRepository;
import com.foodbridge.foodbridge.repository.NgoRepository;
import com.foodbridge.foodbridge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AdminService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private NgoRepository ngoRepository;

    @Autowired
    private FoodDonationRepository foodDonationRepository;

    // View All Users
    public List<UserResponse> getAllUsers() {

        return userRepository.findAll()
                .stream()
                .map(this::convertUser)
                .collect(Collectors.toList());
    }

    // View All NGOs
    public List<NgoResponse> getAllNgos() {

        return ngoRepository.findAll()
                .stream()
                .map(this::convertNgo)
                .collect(Collectors.toList());
    }

    // Verify NGO
    public NgoResponse verifyNgo(Long ngoId) {

        Ngo ngo = ngoRepository.findById(ngoId)
                .orElseThrow(() -> new RuntimeException("NGO not found"));

        ngo.setIsVerified(true);

        return convertNgo(ngoRepository.save(ngo));
    }

    // Admin Dashboard Statistics
    public AdminDashboardResponse getDashboard() {

        AdminDashboardResponse response = new AdminDashboardResponse();

        response.setTotalUsers(userRepository.count());

        response.setTotalNGOs(ngoRepository.count());

        response.setVerifiedNGOs(
                ngoRepository.countByIsVerified(true));

        response.setTotalDonations(
                foodDonationRepository.count());

        response.setAvailableDonations(
                foodDonationRepository.countByStatus(FoodStatus.AVAILABLE));

        response.setReservedDonations(
                foodDonationRepository.countByStatus(FoodStatus.RESERVED));

        response.setCollectedDonations(
                foodDonationRepository.countByStatus(FoodStatus.AQUA_PICKED_UP)
                        + foodDonationRepository.countByStatus(FoodStatus.COMPOST_PICKED_UP));

        return response;
    }

    // Delete NGO
    public String deleteNgo(Long ngoId) {

        Ngo ngo = ngoRepository.findById(ngoId)
                .orElseThrow(() -> new RuntimeException("NGO not found"));

        List<FoodDonation> donations =
                foodDonationRepository.findByNgoId(ngoId);

        for (FoodDonation donation : donations) {

            donation.setNgo(null);
            donation.setStatus(FoodStatus.AVAILABLE);
        }

        foodDonationRepository.saveAll(donations);

        ngoRepository.delete(ngo);

        return "NGO deleted successfully";
    }

    // Delete Donation
    public String deleteDonation(Long donationId) {

        if (!foodDonationRepository.existsById(donationId)) {
            throw new RuntimeException("Donation not found");
        }

        foodDonationRepository.deleteById(donationId);

        return "Donation deleted successfully";
    }

    private UserResponse convertUser(User user) {

        UserResponse response = new UserResponse();

        response.setId(user.getId());
        response.setFullName(user.getFullName());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole().name());

        return response;
    }

    private NgoResponse convertNgo(Ngo ngo) {

        NgoResponse response = new NgoResponse();

        response.setId(ngo.getId());
        response.setOrganizationName(ngo.getOrganizationName());
        response.setContactPerson(ngo.getContactPerson());
        response.setEmail(ngo.getEmail());
        response.setPhoneNumber(ngo.getPhoneNumber());
        response.setAddress(ngo.getAddress());
        response.setCity(ngo.getCity());
        response.setPincode(ngo.getPincode());
        response.setIsVerified(ngo.getIsVerified());

        return response;
    }
}