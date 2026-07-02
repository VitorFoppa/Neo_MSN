package com.vitor.backend.message;

import java.io.IOException;
import java.util.List;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.vitor.backend.message.dto.MessageResponseDTO;
import com.vitor.backend.message.dto.SendMessageRequest;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/messages")
@RequiredArgsConstructor
public class MessageController {

    private final MessageService messageService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MessageResponseDTO send(
            @RequestBody SendMessageRequest request,
            Authentication authentication
    ) {
        return messageService.send(request, authentication);
    }

    @PostMapping("/upload-image")
    @ResponseStatus(HttpStatus.CREATED)
    public MessageResponseDTO uploadImage(
            @RequestParam UUID conversationId,
            @RequestParam("file") MultipartFile file,
            Authentication authentication
    ) throws IOException {

        return messageService.uploadImage(conversationId, file, authentication);
    }

    @GetMapping("/conversation/{conversationId}")
    public List<MessageResponseDTO> findMessages(
            @PathVariable UUID conversationId,
            Authentication authentication
    ) {
        return messageService.findMessages(conversationId, authentication);
    }

    @PostMapping("/mark-read/{conversationId}")
    @ResponseStatus(HttpStatus.OK)
    public void markAsRead(
            @PathVariable UUID conversationId,
            Authentication authentication
    ) {
        messageService.markAsRead(conversationId, authentication);
    }
}