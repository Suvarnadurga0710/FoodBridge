package com.foodbridge.foodbridge.repository;

import com.foodbridge.foodbridge.entity.FoodDonation;
import com.foodbridge.foodbridge.enums.FoodStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;
@Repository
public interface FoodDonationRepository extends JpaRepository<FoodDonation, Long> {

    List<FoodDonation> findByNgoId(Long ngoId);

    List<FoodDonation> findByDonorId(Long donorId);
    long countByStatus(FoodStatus status);
    List<FoodDonation> findByStatusAndNgoDeadlineBefore(
            FoodStatus status,
            LocalDateTime ngoDeadline
    );
    List<FoodDonation> findByStatus(FoodStatus status);
}