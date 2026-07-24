package com.foodbridge.foodbridge.dto;
import java.util.List;
import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;
import java.util.List;
import java.time.LocalDateTime;

@Data
public class FoodDonationRequest {

    @NotNull(message = "Donor ID is required")
    private Long donorId;

    @NotBlank(message = "Event name is required")
    private String eventName;


    @NotNull(message = "Food items are required")
    private List<FoodItemRequest> foodItems;
    @NotNull(message = "Estimated servings are required")
    @Positive(message = "Estimated servings must be greater than 0")
    private Integer estimatedServings;

    @NotNull(message = "Weight is required")
    @Positive(message = "Weight must be greater than 0")
    private Double weight;

    @NotBlank(message = "Address is required")
    private String address;

    @NotBlank(message = "Contact number is required")
    private String contactNumber;

    @NotBlank(message = "Image URL is required")
    private String imageUrl;

    @NotNull(message = "Expiry time is required")
    @Future(message = "Expiry time must be in the future")
    private LocalDateTime expiryTime;
}