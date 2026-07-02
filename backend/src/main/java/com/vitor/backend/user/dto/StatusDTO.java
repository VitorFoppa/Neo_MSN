package com.vitor.backend.user.dto;

import com.vitor.backend.user.UserStatus;

public record StatusDTO(
        String userId,
        UserStatus status
) {}