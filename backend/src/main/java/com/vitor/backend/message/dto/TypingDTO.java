package com.vitor.backend.message.dto;

import java.util.UUID;

public record TypingDTO(
        UUID conversationId,
        UUID userId
) {
}