package com.vitor.backend.friendship;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import com.vitor.backend.conversation.ConversationService;
import com.vitor.backend.friendship.dto.FriendRequestDTO;
import com.vitor.backend.friendship.dto.FriendshipResponseDTO;
import com.vitor.backend.user.PresenceService;
import com.vitor.backend.user.User;
import com.vitor.backend.user.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class FriendshipService {

    private final FriendshipRepository friendshipRepository;
    private final UserRepository userRepository;
    private final ConversationService conversationService;
    private final PresenceService presenceService;

    public void sendRequest(
            FriendRequestDTO request,
            Authentication authentication
    ) {

        User sender =
                (User) authentication.getPrincipal();

        User receiver =
                userRepository.findByEmail(
                        request.email()
                )
                .orElseThrow();

        if (sender.getId().equals(receiver.getId())) {
            throw new RuntimeException(
                    "Você não pode adicionar a si mesmo"
            );
        }

        if (
            friendshipRepository
                    .existsBySenderIdAndReceiverId(
                            sender.getId(),
                            receiver.getId()
                    )
        ) {
            throw new RuntimeException(
                    "Solicitação já enviada"
            );
        }

        if (
            friendshipRepository
                    .existsByReceiverIdAndSenderId(
                            sender.getId(),
                            receiver.getId()
                    )
        ) {
            throw new RuntimeException(
                    "Já existe uma solicitação"
            );
        }

        Friendship friendship =
                Friendship.builder()
                        .sender(sender)
                        .receiver(receiver)
                        .status(
                                FriendshipStatus.PENDING
                        )
                        .createdAt(
                                LocalDateTime.now()
                        )
                        .build();

        friendshipRepository.save(friendship);
    }

    public List<String> getOnlineFriends(
        Authentication authentication
) {

    User currentUser =
            (User) authentication.getPrincipal();

    return friendshipRepository
            .findBySenderIdOrReceiverId(
                    currentUser.getId(),
                    currentUser.getId()
            )
            .stream()
            .filter(friendship ->
                    friendship.getStatus()
                            == FriendshipStatus.ACCEPTED
            )
            .map(friendship ->

                    friendship.getSender()
                            .getId()
                            .equals(
                                    currentUser.getId()
                            )
                            ? friendship.getReceiver()
                            : friendship.getSender()

            )
            .filter(friend ->
                    presenceService.isOnline(
                            friend.getId().toString()
                    )
            )
            .map(friend ->
                    friend.getId().toString()
            )
            .toList();
}

    public List<FriendshipResponseDTO>
    getRequests(
            Authentication authentication
    ) {

        User currentUser =
                (User) authentication.getPrincipal();

        return friendshipRepository
                .findByReceiverIdAndStatus(
                        currentUser.getId(),
                        FriendshipStatus.PENDING
                )
                .stream()
                .map(friendship ->

                        new FriendshipResponseDTO(
                                friendship.getId(),

                                friendship
                                        .getSender()
                                        .getId(),

                                friendship
                                        .getSender()
                                        .getUsername(),

                                friendship
                                        .getSender()
                                        .getEmail(),

                                friendship
                                        .getSender()
                                        .getProfilePicture(),

                                friendship
                                        .getSender()
                                        .getPersonalMessage()
                        )

                )
                .toList();
    }

    public void acceptRequest(
            UUID friendshipId,
            Authentication authentication
    ) {

        User currentUser =
                (User) authentication.getPrincipal();

        Friendship friendship =
                friendshipRepository
                        .findById(friendshipId)
                        .orElseThrow();

        if (
            !friendship.getReceiver()
                    .getId()
                    .equals(currentUser.getId())
        ) {
            throw new RuntimeException(
                    "Você não pode aceitar esta solicitação"
            );
        }

        friendship.setStatus(
                FriendshipStatus.ACCEPTED
        );

        friendshipRepository.save(
                friendship
        );

        conversationService.createFriendConversation(
                friendship.getSender(),
                friendship.getReceiver()
        );
    }

    public void rejectRequest(
            UUID friendshipId,
            Authentication authentication
    ) {

        User currentUser =
                (User) authentication.getPrincipal();

        Friendship friendship =
                friendshipRepository
                        .findById(friendshipId)
                        .orElseThrow();

        if (
            !friendship.getReceiver()
                    .getId()
                    .equals(currentUser.getId())
        ) {
            throw new RuntimeException(
                    "Você não pode rejeitar esta solicitação"
            );
        }

        friendship.setStatus(
                FriendshipStatus.REJECTED
        );

        friendshipRepository.save(
                friendship
        );
    }

    public List<FriendshipResponseDTO>
    getFriends(
            Authentication authentication
    ) {

        User currentUser =
                (User) authentication.getPrincipal();

        return friendshipRepository
                .findBySenderIdOrReceiverId(
                        currentUser.getId(),
                        currentUser.getId()
                )
                .stream()
                .filter(friendship ->
                        friendship.getStatus()
                                == FriendshipStatus.ACCEPTED
                )
                .map(friendship -> {

                    User friend =
                            friendship
                                    .getSender()
                                    .getId()
                                    .equals(
                                            currentUser.getId()
                                    )
                                    ? friendship.getReceiver()
                                    : friendship.getSender();

                    return new FriendshipResponseDTO(
                            friendship.getId(),
                            friend.getId(),
                            friend.getUsername(),
                            friend.getEmail(),
                            friend.getProfilePicture(),
                            friend.getPersonalMessage()
                    );
                })
                .toList();
    }
}