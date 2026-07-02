package com.vitor.backend.message.dto;

import java.util.UUID;

public record SendMessageRequest(
        UUID conversationId,
        String content
) {}