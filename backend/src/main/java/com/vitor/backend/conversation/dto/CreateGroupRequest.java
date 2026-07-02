package com.vitor.backend.conversation.dto;

import java.util.List;
import java.util.UUID;

public record CreateGroupRequest(

        String name,

        List<UUID> participantIds

) {}