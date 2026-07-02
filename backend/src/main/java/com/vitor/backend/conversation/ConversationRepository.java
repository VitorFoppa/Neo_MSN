package com.vitor.backend.conversation;

import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.vitor.backend.user.User;

public interface ConversationRepository
        extends JpaRepository<Conversation, UUID> {

    List<Conversation>
    findByParticipantsContainingOrderByLastMessageAtDesc(
            User user
    );
}