package com.vitor.backend.message.dto;

import java.time.LocalDateTime;
import java.util.UUID;

import com.vitor.backend.message.MessageStatus;
import com.vitor.backend.message.MessageType;

public record MessageResponseDTO(
        UUID id,
        UUID conversationId,
        String content,

        MessageType type,
        String attachmentUrl,

        MessageStatus status,

        UUID senderId,
        String senderEmail,
        String senderUsername,
        String senderProfilePicture,

        LocalDateTime sentAt
) {}