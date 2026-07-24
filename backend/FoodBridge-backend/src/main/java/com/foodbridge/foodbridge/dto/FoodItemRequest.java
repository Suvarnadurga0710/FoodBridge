package com.foodbridge.foodbridge.dto;

import lombok.Data;

@Data
public class FoodItemRequest {

    private String foodName;
    private Double quantity;
    private String unit;
}