package com.vitor.backend.conversation.dto;

import java.util.UUID;

public record CreateConversationRequest(
        UUID participantId
) {
}