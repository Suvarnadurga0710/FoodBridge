package com.foodbridge.foodbridge.service;
import com.foodbridge.foodbridge.dto.UpdateProfileRequest;
import com.foodbridge.foodbridge.dto.LoginRequest;
import com.foodbridge.foodbridge.dto.LoginResponse;
import com.foodbridge.foodbridge.dto.RegisterRequest;
import com.foodbridge.foodbridge.dto.UserResponse;
import com.foodbridge.foodbridge.entity.User;
import com.foodbridge.foodbridge.exception.UserAlreadyExistsException;
import com.foodbridge.foodbridge.repository.UserRepository;
import com.foodbridge.foodbridge.security.JwtService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.foodbridge.foodbridge.entity.Ngo;
import com.foodbridge.foodbridge.repository.NgoRepository;
import com.foodbridge.foodbridge.enums.Role;
@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private NgoRepository ngoRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtService jwtService;

    public UserResponse registerUser(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new UserAlreadyExistsException("Email already exists");
        }

        User user = new User();

        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhoneNumber(request.getPhoneNumber());
        user.setRole(request.getRole());
        user.setOrganizationName(request.getOrganizationName());
        user.setAddress(request.getAddress());
        user.setCity(request.getCity());
        user.setPincode(request.getPincode());

        User savedUser = userRepository.save(user);
        if (savedUser.getRole() == Role.NGO) {

            Ngo ngo = new Ngo();

            ngo.setOrganizationName(savedUser.getOrganizationName());
            ngo.setContactPerson(savedUser.getFullName());
            ngo.setEmail(savedUser.getEmail());
            ngo.setPhoneNumber(savedUser.getPhoneNumber());
            ngo.setAddress(savedUser.getAddress());
            ngo.setCity(savedUser.getCity());
            ngo.setPincode(savedUser.getPincode());
            ngo.setIsVerified(false);

            // IMPORTANT
            ngo.setUser(savedUser);

            ngoRepository.save(ngo);

            System.out.println("NGO SAVED : " + ngo.getId());
        }

        UserResponse response = new UserResponse();

        response.setId(savedUser.getId());
        response.setFullName(savedUser.getFullName());
        response.setEmail(savedUser.getEmail());
        response.setPhoneNumber(savedUser.getPhoneNumber());
        response.setRole(savedUser.getRole().name());
        response.setOrganizationName(savedUser.getOrganizationName());
        response.setAddress(savedUser.getAddress());
        response.setCity(savedUser.getCity());
        response.setPincode(savedUser.getPincode());
        response.setIsVerified(savedUser.getIsVerified());
        response.setIsActive(savedUser.getIsActive());

        return response;
    }

    public LoginResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid Email"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid Password");
        }

        String token = jwtService.generateToken(user.getEmail());

        LoginResponse response = new LoginResponse();

        response.setId(user.getId());
        response.setFullName(user.getFullName());
        response.setEmail(user.getEmail());
        response.setPhoneNumber(user.getPhoneNumber());
        response.setRole(user.getRole().name());
        response.setOrganizationName(user.getOrganizationName());
        response.setAddress(user.getAddress());
        response.setCity(user.getCity());
        response.setPincode(user.getPincode());
        response.setToken(token);
        response.setMessage("Login Successful");

        return response;
    }
    public UserResponse getProfile(Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        UserResponse response = new UserResponse();

        response.setId(user.getId());
        response.setFullName(user.getFullName());
        response.setEmail(user.getEmail());
        response.setPhoneNumber(user.getPhoneNumber());
        response.setRole(user.getRole().name());
        response.setOrganizationName(user.getOrganizationName());
        response.setAddress(user.getAddress());
        response.setCity(user.getCity());
        response.setPincode(user.getPincode());
        response.setIsVerified(user.getIsVerified());
        response.setIsActive(user.getIsActive());

        return response;
    }
    public UserResponse updateProfile(Long id, UpdateProfileRequest request) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setFullName(request.getFullName());
        user.setPhoneNumber(request.getPhoneNumber());
        user.setOrganizationName(request.getOrganizationName());
        user.setAddress(request.getAddress());
        user.setCity(request.getCity());
        user.setPincode(request.getPincode());

        User updatedUser = userRepository.save(user);

        // Update NGO details if the user is an NGO
        if (updatedUser.getRole() == Role.NGO) {

            Ngo ngo = ngoRepository.findByUser(updatedUser).orElse(null);

            if (ngo != null) {

                ngo.setOrganizationName(updatedUser.getOrganizationName());
                ngo.setContactPerson(updatedUser.getFullName());
                ngo.setPhoneNumber(updatedUser.getPhoneNumber());
                ngo.setAddress(updatedUser.getAddress());
                ngo.setCity(updatedUser.getCity());
                ngo.setPincode(updatedUser.getPincode());

                ngoRepository.save(ngo);
            }
        }

        UserResponse response = new UserResponse();

        response.setId(updatedUser.getId());
        response.setFullName(updatedUser.getFullName());
        response.setEmail(updatedUser.getEmail());
        response.setPhoneNumber(updatedUser.getPhoneNumber());
        response.setRole(updatedUser.getRole().name());
        response.setOrganizationName(updatedUser.getOrganizationName());
        response.setAddress(updatedUser.getAddress());
        response.setCity(updatedUser.getCity());
        response.setPincode(updatedUser.getPincode());
        response.setIsVerified(updatedUser.getIsVerified());
        response.setIsActive(updatedUser.getIsActive());

        return response;
    }
}