package com.foodbridge.foodbridge.entity;

import com.foodbridge.foodbridge.enums.FoodStatus;
import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "food_donations")
@Data
public class FoodDonation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String eventName;

    @OneToMany(
            mappedBy = "donation",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private List<FoodItem> foodItems;

    private Integer estimatedServings;

    private Double weight;

    private String address;

    private String contactNumber;

    private String imagePath;

    private LocalDateTime expiryTime;

    @Enumerated(EnumType.STRING)
    private FoodStatus status;

    private LocalDateTime createdAt = LocalDateTime.now();

    private LocalDateTime ngoDeadline;

    @ManyToOne
    @JoinColumn(name = "donor_id")
    private User donor;

    @ManyToOne
    @JoinColumn(name = "ngo_id")
    private Ngo ngo;

}