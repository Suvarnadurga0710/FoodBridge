package com.foodbridge.foodbridge.scheduler;

import com.foodbridge.foodbridge.entity.FoodDonation;
import com.foodbridge.foodbridge.enums.FoodStatus;
import com.foodbridge.foodbridge.repository.FoodDonationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class DonationScheduler {

    @Autowired
    private FoodDonationRepository foodDonationRepository;

    // Runs every minute
    @Scheduled(fixedRate = 60000)
    @Transactional
    public void moveExpiredDonationsToVolunteer() {

        System.out.println("==================================");
        System.out.println("Scheduler Running At : " + LocalDateTime.now());
        System.out.println("==================================");

        List<FoodDonation> donations =
                foodDonationRepository.findByStatus(FoodStatus.AVAILABLE);

        for (FoodDonation donation : donations) {

            System.out.println("----------------------------------");
            System.out.println("Donation ID   : " + donation.getId());
            System.out.println("Event Name    : " + donation.getEventName());
            System.out.println("Current Time  : " + LocalDateTime.now());
            System.out.println("Expiry Time   : " + donation.getExpiryTime());

            if (donation.getExpiryTime() != null &&
                    LocalDateTime.now().isAfter(donation.getExpiryTime())) {

                System.out.println(">>> Donation Expired");
                System.out.println("Changing Status to VOLUNTEER_PENDING");

                donation.setStatus(FoodStatus.VOLUNTEER_PENDING);

                foodDonationRepository.save(donation);

                System.out.println("Status Updated Successfully");
            } else {

                System.out.println("Donation Still Available");
            }
        }

        System.out.println("Scheduler Completed");
        System.out.println();
    }

    // Runs every minute
    @Scheduled(fixedRate = 60000)
    @Transactional
    public void moveVolunteerPendingToFinalStage() {

        List<FoodDonation> donations =
                foodDonationRepository.findByStatus(FoodStatus.VOLUNTEER_PENDING);

        for (FoodDonation donation : donations) {

            // Give volunteer 10 minutes after expiry
            if (donation.getExpiryTime() != null &&
                    LocalDateTime.now().isAfter(
                            donation.getExpiryTime().plusMinutes(10))) {

                boolean onlyRice = donation.getFoodItems()
                        .stream()
                        .allMatch(item -> {

                            String food = item.getFoodName()
                                    .trim()
                                    .toLowerCase();

                            return food.equals("rice")
                                    || food.equals("plain rice")
                                    || food.equals("white rice")
                                    || food.equals("cooked rice");

                        });

                if (onlyRice) {

                    donation.setStatus(FoodStatus.AQUA_PENDING);

                    System.out.println("Donation " + donation.getId()
                            + " moved to AQUA_PENDING");

                } else {

                    donation.setStatus(FoodStatus.COMPOST_PENDING);

                    System.out.println("Donation " + donation.getId()
                            + " moved to COMPOST_PENDING");

                }

                foodDonationRepository.save(donation);
            }
        }
    }
}