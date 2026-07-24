package com.foodbridge.foodbridge;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class FoodBridgeBackendApplication {

    public static void main(String[] args) {
        SpringApplication.run(FoodBridgeBackendApplication.class, args);
    }

}