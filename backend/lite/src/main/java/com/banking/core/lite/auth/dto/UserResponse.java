package com.banking.core.lite.auth.dto;

import com.banking.core.lite.auth.entity.User;
import com.banking.core.lite.auth.entity.VerificationStatus;
import java.time.Instant;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

public record UserResponse(
        UUID id,
        String username,
        String email,
        boolean isVerified,
        VerificationStatus verificationStatus,
        Set<String> roles,
        Instant createdAt
) {
    public static UserResponse fromEntity(User user) {
        return new UserResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.isVerified(),
                user.getVerificationStatus(),
                user.getRoles() != null 
                        ? user.getRoles().stream().map(r -> r.getName().name()).collect(Collectors.toSet()) 
                        : Set.of(),
                user.getCreatedAt()
        );
    }
}
