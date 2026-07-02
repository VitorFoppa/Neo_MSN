package com.vitor.backend.message;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.vitor.backend.conversation.Conversation;
import com.vitor.backend.conversation.ConversationRepository;
import com.vitor.backend.message.dto.MessageResponseDTO;
import com.vitor.backend.message.dto.SendMessageRequest;
import com.vitor.backend.message.mapper.MessageMapper;
import com.vitor.backend.user.User;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class MessageService {

    private final MessageRepository messageRepository;
    private final ConversationRepository conversationRepository;
    private final MessageMapper messageMapper;
    private final SimpMessagingTemplate messagingTemplate;

    private boolean isParticipant(Conversation conversation, User user) {
        return conversation.getParticipants()
                .stream()
                .anyMatch(p -> p.getId().equals(user.getId()));
    }

    public void markAsDelivered(UUID messageId) {
        Message message = messageRepository.findById(messageId)
                .orElseThrow();

        if (message.getStatus() == MessageStatus.SENT) {
            message.setStatus(MessageStatus.DELIVERED);
            messageRepository.save(message);
        }
    }

    public void markAsRead(UUID conversationId, Authentication authentication) {

        User user = (User) authentication.getPrincipal();

        List<Message> messages =
                messageRepository.findByConversationIdOrderBySentAtAsc(conversationId);

        boolean updated = false;

        for (Message message : messages) {

            if (!message.getSender().getId().equals(user.getId())
                    && message.getStatus() != MessageStatus.READ) {

                message.setStatus(MessageStatus.READ);
                updated = true;
            }
        }

        messageRepository.saveAll(messages);

        if (updated) {
            messagingTemplate.convertAndSend(
                    "/topic/message-status/" + conversationId,
                    conversationId
            );
        }
    }

    public List<MessageResponseDTO> findMessages(UUID conversationId, Authentication authentication) {

        User currentUser = (User) authentication.getPrincipal();

        Conversation conversation = conversationRepository.findById(conversationId)
                .orElseThrow();

        if (!isParticipant(conversation, currentUser)) {
            throw new RuntimeException("Você não participa desta conversa");
        }

        return messageRepository.findByConversationIdOrderBySentAtAsc(conversationId)
                .stream()
                .map(messageMapper::toDTO)
                .toList();
    }

    public MessageResponseDTO send(SendMessageRequest request, Authentication authentication) {

        User sender = (User) authentication.getPrincipal();

        Conversation conversation = conversationRepository.findById(request.conversationId())
                .orElseThrow();

        if (!isParticipant(conversation, sender)) {
            throw new RuntimeException("Você não participa desta conversa");
        }

        Message message = Message.builder()
                .content(request.content())
                .type(MessageType.TEXT)
                .attachmentUrl(null)
                .status(MessageStatus.SENT)
                .sender(sender)
                .conversation(conversation)
                .sentAt(LocalDateTime.now())
                .build();

        Message saved = messageRepository.save(message);

        conversation.setLastMessage(saved.getContent());
        conversation.setLastMessageAt(saved.getSentAt());
        conversationRepository.save(conversation);

        MessageResponseDTO dto = messageMapper.toDTO(saved);

        messagingTemplate.convertAndSend(
                "/topic/conversation/" + conversation.getId(),
                dto
        );

        conversation.getParticipants()
                .stream()
                .filter(p -> !p.getId().equals(sender.getId()))
                .forEach(p ->
                        messagingTemplate.convertAndSend(
                                "/topic/user/" + p.getId(),
                                dto
                        )
                );

        return dto;
    }

    public MessageResponseDTO uploadImage(UUID conversationId, MultipartFile file, Authentication authentication)
            throws IOException {

        User sender = (User) authentication.getPrincipal();

        Conversation conversation = conversationRepository.findById(conversationId)
                .orElseThrow();

        if (!isParticipant(conversation, sender)) {
            throw new RuntimeException("Você não participa desta conversa");
        }

        String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();

        Path uploadPath = Paths.get("uploads/chat-images");
        Files.createDirectories(uploadPath);

        Path destination = uploadPath.resolve(fileName);

        Files.copy(file.getInputStream(), destination, StandardCopyOption.REPLACE_EXISTING);

        String imageUrl = "/uploads/chat-images/" + fileName;

        Message message = Message.builder()
                .content("")
                .type(MessageType.IMAGE)
                .attachmentUrl(imageUrl)
                .status(MessageStatus.SENT)
                .sender(sender)
                .conversation(conversation)
                .sentAt(LocalDateTime.now())
                .build();

        Message saved = messageRepository.save(message);

        conversation.setLastMessage("📷 Imagem");
        conversation.setLastMessageAt(saved.getSentAt());
        conversationRepository.save(conversation);

        MessageResponseDTO dto = messageMapper.toDTO(saved);

        messagingTemplate.convertAndSend(
                "/topic/conversation/" + conversation.getId(),
                dto
        );

        conversation.getParticipants()
                .stream()
                .filter(p -> !p.getId().equals(sender.getId()))
                .forEach(p ->
                        messagingTemplate.convertAndSend(
                                "/topic/user/" + p.getId(),
                                dto
                        )
                );

        return dto;
    }
}