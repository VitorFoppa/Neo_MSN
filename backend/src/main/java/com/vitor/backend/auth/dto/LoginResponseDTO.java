package com.vitor.backend.auth.dto;

import java.util.UUID;

public record LoginResponseDTO(
        String token,
        UUID userId,
        String username,
        String email
) {
}