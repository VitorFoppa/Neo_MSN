package com.vitor.backend.message.mapper;

import org.springframework.stereotype.Component;

import com.vitor.backend.message.Message;
import com.vitor.backend.message.dto.MessageResponseDTO;

@Component
public class MessageMapper {

    public MessageResponseDTO toDTO(
            Message message
    ) {

        return new MessageResponseDTO(
                message.getId(),
                message.getConversation().getId(),
                message.getContent(),

                message.getType(),
                message.getAttachmentUrl(),

                message.getStatus(),

                message.getSender().getId(),
                message.getSender().getEmail(),
                message.getSender().getUsername(),
                message.getSender().getProfilePicture(),

                message.getSentAt()
        );
    }
}