package com.vitor.backend.auth.dto;

public record RegisterRequest(
        String username,
        String email,
        String password
) {
}