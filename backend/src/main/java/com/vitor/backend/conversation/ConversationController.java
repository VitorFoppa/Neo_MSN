package com.vitor.backend.conversation;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.vitor.backend.conversation.dto.ConversationResponseDTO;
import com.vitor.backend.conversation.dto.CreateConversationRequest;
import com.vitor.backend.conversation.dto.CreateGroupRequest;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/conversations")
@RequiredArgsConstructor
public class ConversationController {

    private final ConversationService conversationService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ConversationResponseDTO create(
            @RequestBody CreateConversationRequest request,
            Authentication authentication
    ) {
        return conversationService.create(
                request,
                authentication
        );
    }

    @PostMapping("/group")
        @ResponseStatus(HttpStatus.CREATED)
        public ConversationResponseDTO createGroup(
                @RequestBody CreateGroupRequest request,
                Authentication authentication
        ) {
        return conversationService.createGroup(
                request,
                authentication
        );
        }

    @GetMapping
    public List<ConversationResponseDTO> findMyConversations(
            Authentication authentication
    ) {
        return conversationService.findMyConversations(
                authentication
        );
    }
}