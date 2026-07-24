package com.foodbridge.foodbridge.security;

import com.foodbridge.foodbridge.entity.User;
import com.foodbridge.foodbridge.repository.UserRepository;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    @Autowired
    private JwtService jwtService;

    @Autowired
    private UserRepository userRepository;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws ServletException, IOException {

        String requestURI = request.getRequestURI();

        // Skip public APIs
        if (requestURI.equals("/api/users/login")
                || requestURI.equals("/api/users/register")
                || requestURI.startsWith("/swagger-ui")
                || requestURI.startsWith("/v3/api-docs")
                || requestURI.equals("/swagger-ui.html")) {

            filterChain.doFilter(request, response);
            return;
        }

        System.out.println("==================================");
        System.out.println("Request URI : " + requestURI);

        String authHeader = request.getHeader("Authorization");

        System.out.println("Authorization Header : " + authHeader);

        if (authHeader != null && authHeader.startsWith("Bearer ")) {

            String token = authHeader.substring(7);

            System.out.println("Token : " + token);

            if (jwtService.isTokenValid(token)) {

                System.out.println("Token is VALID");

                String email = jwtService.extractEmail(token);

                System.out.println("Email : " + email);

                User user = userRepository.findByEmail(email).orElse(null);

                if (user != null) {

                    UsernamePasswordAuthenticationToken authentication =
                            new UsernamePasswordAuthenticationToken(
                                    email,
                                    null,
                                    List.of(
                                            new SimpleGrantedAuthority(
                                                    "ROLE_" + user.getRole().name()
                                            )
                                    )
                            );

                    SecurityContextHolder.getContext()
                            .setAuthentication(authentication);

                    System.out.println("Authentication Set Successfully");

                } else {

                    System.out.println("User NOT Found");

                }

            } else {

                System.out.println("Token is INVALID");

            }

        } else {

            System.out.println("Authorization Header Missing");

        }

        System.out.println("==================================");

        filterChain.doFilter(request, response);
    }
}