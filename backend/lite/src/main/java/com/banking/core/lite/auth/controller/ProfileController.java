package com.banking.core.lite.auth.controller;

import com.banking.core.lite.auth.dto.Profile;
import com.banking.core.lite.auth.service.MyCustomUserDetails;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.stream.Collectors;

@RestController
@RequestMapping("/test")
public class ProfileController {
    @GetMapping
    public String getTest(){
        return "Hello";
    }
    @GetMapping("/me")
    public ResponseEntity<Profile> profiler(@AuthenticationPrincipal MyCustomUserDetails user){
          Profile profile=new Profile();
          profile.setUserId(user.getUserId());
          profile.setUsername(user.getActualUsername());
          profile.setEmail(user.getEmail());
          profile.setVerified(user.isVerified());
          if (user.getAuthorities() != null) {
              profile.setRoles(user.getAuthorities().stream()
                      .map(GrantedAuthority::getAuthority)
                      .collect(Collectors.toSet()));
          }
        return ResponseEntity.ok(profile);
    }

}


