package com.vitor.backend.message;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

import com.vitor.backend.message.dto.NudgeDTO;
import com.vitor.backend.message.dto.TypingDTO;
import com.vitor.backend.user.PresenceService;
import com.vitor.backend.user.dto.ChangeStatusDTO;
import com.vitor.backend.user.dto.PresenceConnectDTO;
import com.vitor.backend.user.dto.PresenceDTO;
import com.vitor.backend.user.dto.StatusDTO;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@Controller
public class MessageWebSocketController {

    private final SimpMessagingTemplate messagingTemplate;
    private final PresenceService presenceService;

    @MessageMapping("/chat.typing")
    public void typing(
            TypingDTO dto
    ) {

        messagingTemplate.convertAndSend(
                "/topic/typing/" +
                dto.conversationId(),
                dto
        );
    }

    @MessageMapping("/chat.nudge")
    public void nudge(
            NudgeDTO dto
    ) {

        messagingTemplate.convertAndSend(
                "/topic/nudge/" +
                dto.conversationId(),
                dto
        );
    }

    @MessageMapping("/presence.connect")
    public void connect(
            PresenceConnectDTO dto,
            SimpMessageHeaderAccessor headerAccessor
    ) {

        headerAccessor
                .getSessionAttributes()
                .put(
                        "userId",
                        dto.userId()
                );

        System.out.println(
                "ONLINE -> " +
                dto.userId()
        );

        presenceService.connect(
                dto.userId()
        );

        messagingTemplate.convertAndSend(
                "/topic/presence",
                new PresenceDTO(
                        dto.userId(),
                        true
                )
        );

        messagingTemplate.convertAndSend(
                "/topic/status",
                new StatusDTO(
                        dto.userId(),
                        presenceService
                                .getStatus(
                                        dto.userId()
                                )
                )
        );
    }

    @MessageMapping("/presence.disconnect")
    public void disconnect(
            PresenceConnectDTO dto
    ) {

        System.out.println(
                "OFFLINE -> " +
                dto.userId()
        );

        presenceService.disconnect(
                dto.userId()
        );

        messagingTemplate.convertAndSend(
                "/topic/presence",
                new PresenceDTO(
                        dto.userId(),
                        false
                )
        );
    }

    @MessageMapping("/presence.status")
    public void changeStatus(
            ChangeStatusDTO dto
    ) {

        presenceService.setStatus(
                dto.userId(),
                dto.status()
        );

        messagingTemplate.convertAndSend(
                "/topic/status",
                new StatusDTO(
                        dto.userId(),
                        dto.status()
                )
        );
    }
}