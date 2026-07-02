package com.vitor.backend.conversation.mapper;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Component;

import com.vitor.backend.conversation.Conversation;
import com.vitor.backend.conversation.dto.ConversationParticipantDTO;
import com.vitor.backend.conversation.dto.ConversationResponseDTO;

@Component
public class ConversationMapper {

    public ConversationResponseDTO toDTO(
            Conversation conversation
    ) {

        List<ConversationParticipantDTO> participants =
                conversation.getParticipants()
                        .stream()
                        .map(user ->

                                new ConversationParticipantDTO(
                                        user.getId(),
                                        user.getEmail(),
                                        user.getUsername(),
                                        user.getProfilePicture()
                                )

                        )
                        .toList();

        List<UUID> adminIds =
                conversation.getAdmins() == null
                        ? List.of()
                        : conversation.getAdmins()
                                .stream()
                                .map(admin -> admin.getId())
                                .toList();

        return new ConversationResponseDTO(

                conversation.getId(),

                participants,

                conversation.getCreatedAt(),

                conversation.getLastMessage(),

                conversation.getLastMessageAt(),

                conversation.isGroupChat(),

                conversation.getName(),

                conversation.getGroupPicture(),

                conversation.getOwner() != null
                        ? conversation.getOwner().getId()
                        : null,

                adminIds
        );
    }
}