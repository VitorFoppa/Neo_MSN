package com.vitor.backend.user.dto;

import com.vitor.backend.user.UserStatus;

public record ChangeStatusDTO(
        String userId,
        UserStatus status
) {}