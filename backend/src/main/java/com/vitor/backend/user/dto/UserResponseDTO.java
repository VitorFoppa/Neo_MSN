package com.vitor.backend.user.dto;

import java.util.UUID;

import com.vitor.backend.user.Role;

public record UserResponseDTO(
        UUID id,
        String username,
        String email,
        String nickname,
        String personalMessage,
        String profilePicture,
        Role role
) {}