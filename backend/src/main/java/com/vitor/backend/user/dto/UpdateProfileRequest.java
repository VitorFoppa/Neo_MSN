package com.vitor.backend.user.dto;

public record UpdateProfileRequest(
        String nickname,
        String personalMessage
) {}