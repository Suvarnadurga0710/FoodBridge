package com.foodbridge.foodbridge.security;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
public class SecurityConfig {

    @Autowired
    private JwtAuthenticationFilter jwtAuthenticationFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http

                // Enable CORS
                .cors(cors -> {})

                // Disable CSRF
                .csrf(csrf -> csrf.disable())

                // Stateless JWT
                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

                .authorizeHttpRequests(auth -> auth

                        // Public APIs
                        .requestMatchers(
                                "/api/users/register",
                                "/api/users/login",
                                "/swagger-ui/**",
                                "/swagger-ui.html",
                                "/v3/api-docs/**"
                        ).permitAll()

                        // Admin
                        .requestMatchers("/api/admin/**")
                        .hasRole("ADMIN")

                        // View Donations

                                .requestMatchers(HttpMethod.GET,
                                        "/api/donations",
                                        "/api/donations/donor/**",
                                        "/api/donations/available",
                                        "/api/donations/ngo",
                                        "/api/donations/ngo/**",
                                        "/api/donations/volunteer-pending",
                                        "/api/donations/volunteer-history",
                                        "/api/donations/delivered",
                                        "/api/donations/resource-history",
                                        "/api/donations/aqua",
                                        "/api/donations/compost")
                        .hasAnyRole(
                                "DONOR",
                                "NGO",
                                "VOLUNTEER",
                                "AQUA_FEED",
                                "COMPOST_CENTER",
                                "ADMIN")
                        // Donate Food
                        .requestMatchers(HttpMethod.POST,
                                "/api/donations")
                        .hasAnyRole("DONOR", "ADMIN")

                        // NGO Actions
                                // NGO Actions
                                // Volunteer Actions
                                .requestMatchers(
                                        HttpMethod.PUT,
                                        "/api/donations/*/volunteer-pickup",
                                        "/api/donations/*/deliver")
                                .hasAnyRole("VOLUNTEER", "ADMIN")

// NGO Actions
                                // NGO Actions
                                .requestMatchers(
                                        HttpMethod.PUT,
                                        "/api/donations/*/reserve",
                                        "/api/donations/*/ngo-pickup")
                                .hasAnyRole("NGO", "ADMIN")

// Aqua Feed
                                // Aqua Feed
                                .requestMatchers(
                                        HttpMethod.PUT,
                                        "/api/donations/*/aqua-pickup")
                                .hasAnyRole("AQUA_FEED", "ADMIN")

// Compost Center
                                .requestMatchers(
                                        HttpMethod.PUT,
                                        "/api/donations/*/compost-pickup")
                                .hasAnyRole("COMPOST_CENTER", "ADMIN")
                        // NGO APIs
                        .requestMatchers("/api/ngos/**")
                        .hasAnyRole("NGO", "ADMIN")

                        // Resource Center

                        // Everything else
                        .anyRequest().authenticated()
                )

                .addFilterBefore(
                        jwtAuthenticationFilter,
                        UsernamePasswordAuthenticationFilter.class
                );

        return http.build();
    }
}