package com.vitor.backend.friendship.dto;

import java.util.UUID;

public record FriendshipResponseDTO(

        UUID id,

        UUID userId,

        String username,

        String email,

        String profilePicture,

        String personalMessage

) {
}