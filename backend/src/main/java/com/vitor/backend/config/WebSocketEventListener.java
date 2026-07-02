package com.vitor.backend.config;

import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;

import com.vitor.backend.user.PresenceService;
import com.vitor.backend.user.UserStatus;
import com.vitor.backend.user.dto.PresenceDTO;
import com.vitor.backend.user.dto.StatusDTO;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class WebSocketEventListener {

    private final PresenceService presenceService;
    private final SimpMessagingTemplate messagingTemplate;

    @EventListener
public void handleDisconnect(
        SessionDisconnectEvent event
) {

    StompHeaderAccessor accessor =
            StompHeaderAccessor.wrap(
                    event.getMessage()
            );

    String userId =
            (String) accessor
                    .getSessionAttributes()
                    .get("userId");

    if (userId != null) {

        presenceService.disconnect(
                userId
        );

        messagingTemplate.convertAndSend(
                "/topic/presence",
                new PresenceDTO(
                        userId,
                        false
                )
        );

        messagingTemplate.convertAndSend(
                "/topic/status",
                new StatusDTO(
                        userId,
                        UserStatus.OFFLINE
                )
        );
    }
}
}