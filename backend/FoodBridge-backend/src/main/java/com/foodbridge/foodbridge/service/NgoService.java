package com.foodbridge.foodbridge.service;

import com.foodbridge.foodbridge.dto.NgoRequest;
import com.foodbridge.foodbridge.dto.NgoResponse;
import com.foodbridge.foodbridge.entity.Ngo;
import com.foodbridge.foodbridge.entity.User;
import com.foodbridge.foodbridge.repository.NgoRepository;
import com.foodbridge.foodbridge.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.foodbridge.foodbridge.entity.Ngo;
import java.util.List;

@Service
public class NgoService {

    @Autowired
    private NgoRepository ngoRepository;

    @Autowired
    private UserRepository userRepository;

    public NgoResponse registerNgo(NgoRequest request) {

        if (ngoRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("NGO email already exists");
        }

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Ngo ngo = new Ngo();

        ngo.setOrganizationName(request.getOrganizationName());
        ngo.setContactPerson(request.getContactPerson());
        ngo.setEmail(request.getEmail());
        ngo.setPhoneNumber(request.getPhoneNumber());
        ngo.setAddress(request.getAddress());
        ngo.setCity(request.getCity());
        ngo.setPincode(request.getPincode());
        ngo.setUser(user);

        Ngo savedNgo = ngoRepository.save(ngo);

        NgoResponse response = new NgoResponse();

        response.setId(savedNgo.getId());
        response.setOrganizationName(savedNgo.getOrganizationName());
        response.setContactPerson(savedNgo.getContactPerson());
        response.setEmail(savedNgo.getEmail());
        response.setPhoneNumber(savedNgo.getPhoneNumber());
        response.setAddress(savedNgo.getAddress());
        response.setCity(savedNgo.getCity());
        response.setPincode(savedNgo.getPincode());
        response.setIsVerified(savedNgo.getIsVerified());

        return response;
    }

    public List<NgoResponse> getAllNgos() {

        List<Ngo> ngos = ngoRepository.findAll();

        return ngos.stream().map(ngo -> {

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

        }).toList();
    }
    public Ngo getNgoByUserId(Long userId) {

        return ngoRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("NGO not found"));

    }

}