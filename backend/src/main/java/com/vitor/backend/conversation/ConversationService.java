package com.vitor.backend.conversation;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import com.vitor.backend.conversation.dto.ConversationResponseDTO;
import com.vitor.backend.conversation.dto.CreateConversationRequest;
import com.vitor.backend.conversation.dto.CreateGroupRequest;
import com.vitor.backend.conversation.mapper.ConversationMapper;
import com.vitor.backend.user.User;
import com.vitor.backend.user.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ConversationService {

    private final ConversationRepository conversationRepository;
    private final UserRepository userRepository;
    private final ConversationMapper conversationMapper;

    private Conversation findExistingConversation(
                User currentUser,
                User participant
        ) {

        return conversationRepository
                .findByParticipantsContainingOrderByLastMessageAtDesc(currentUser)
                .stream()
                .filter(conversation ->

                        conversation.getParticipants().size() == 2

                        &&

                        conversation.getParticipants()
                                .stream()
                                .anyMatch(user ->
                                        user.getId().equals(
                                                participant.getId()
                                        )
                                )
                )
                .findFirst()
                .orElse(null);
        }

public Conversation createFriendConversation(
        User user1,
        User user2
) {

    Conversation existingConversation =
            findExistingConversation(
                    user1,
                    user2
            );

    if (existingConversation != null) {
        return existingConversation;
    }

    LocalDateTime now =
            LocalDateTime.now();

    Conversation conversation =
            Conversation.builder()
                    .participants(
                            List.of(
                                    user1,
                                    user2
                            )
                    )
                    .createdAt(now)
                    .lastMessage("")
                    .lastMessageAt(now)
                    .build();

    return conversationRepository.save(
            conversation
    );
}

    public List<ConversationResponseDTO> findMyConversations(
                Authentication authentication
        ) {

        User currentUser =
                (User) authentication.getPrincipal();

        return conversationRepository
                .findByParticipantsContainingOrderByLastMessageAtDesc(currentUser)
                .stream()
                .map(conversationMapper::toDTO)
                .toList();
        }

    public ConversationResponseDTO create(
            CreateConversationRequest request,
            Authentication authentication
    ) {

        User currentUser =
                (User) authentication.getPrincipal();

        User participant =
                userRepository.findById(request.participantId())
                        .orElseThrow();

        if (currentUser.getId().equals(
                        participant.getId()
                )) {
                throw new RuntimeException(
                        "Você não pode criar uma conversa consigo mesmo"
                );
                }

        Conversation existingConversation =
                        findExistingConversation(
                                currentUser,
                                participant
                        );

                if (existingConversation != null) {
                return conversationMapper
                        .toDTO(existingConversation);
                }

        LocalDateTime now = LocalDateTime.now();

        Conversation conversation =
                Conversation.builder()
                        .participants(
                                List.of(currentUser, participant)
                        )
                        .createdAt(now)
                        .lastMessage("")
                        .lastMessageAt(now)
                        .build();

        Conversation saved =
                conversationRepository.save(conversation);

        return conversationMapper.toDTO(saved);
    }

    public ConversationResponseDTO createGroup(
        CreateGroupRequest request,
        Authentication authentication
) {

    User currentUser =
            (User) authentication.getPrincipal();

    List<User> participants =
                new ArrayList<>(
                        userRepository.findAllById(
                                request.participantIds()
                        )
                );

        if (
        participants.stream()
                .noneMatch(user ->
                user.getId().equals(
                        currentUser.getId()
                )
                )
        ) {
        participants.add(currentUser);
        }

    LocalDateTime now =
            LocalDateTime.now();

    Conversation group =
            Conversation.builder()
                    .groupChat(true)
                    .name(request.name())
                    .groupPicture(null)
                    .owner(currentUser)
                    .admins(
                            List.of(currentUser)
                    )
                    .participants(participants)
                    .createdAt(now)
                    .lastMessage("")
                    .lastMessageAt(now)
                    .build();

    Conversation saved =
            conversationRepository.save(
                    group
            );

    return conversationMapper.toDTO(
            saved
    );
}
}