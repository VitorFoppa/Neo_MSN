package com.vitor.backend.user.dto;

public record PresenceDTO(
        String userId,
        boolean online
) {
}