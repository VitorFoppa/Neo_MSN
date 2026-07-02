package com.vitor.backend.friendship;

import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

public interface FriendshipRepository
        extends JpaRepository<Friendship, UUID> {

    List<Friendship> findByReceiverIdAndStatus(
            UUID receiverId,
            FriendshipStatus status
    );

    List<Friendship> findBySenderIdOrReceiverId(
            UUID senderId,
            UUID receiverId
    );

    boolean existsBySenderIdAndReceiverId(
            UUID senderId,
            UUID receiverId
    );

    boolean existsByReceiverIdAndSenderId(
            UUID receiverId,
            UUID senderId
    );
}