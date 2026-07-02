package com.vitor.backend.conversation.dto;

import java.util.UUID;

public record ConversationParticipantDTO(
        UUID id,
        String email,
        String username,
        String profilePicture
) {}