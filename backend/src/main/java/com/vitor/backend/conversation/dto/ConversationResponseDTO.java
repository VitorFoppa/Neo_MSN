package com.vitor.backend.conversation.dto;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public record ConversationResponseDTO(

        UUID id,

        List<ConversationParticipantDTO> participants,

        LocalDateTime createdAt,

        String lastMessage,

        LocalDateTime lastMessageAt,

        boolean groupChat,

        String name,

        String groupPicture,

        UUID ownerId,

        List<UUID> adminIds

) {}