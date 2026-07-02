package com.vitor.backend.user.mapper;

import org.springframework.stereotype.Component;

import com.vitor.backend.user.User;
import com.vitor.backend.user.dto.UserResponseDTO;

@Component
public class UserMapper {

    public UserResponseDTO toDTO(User user) {
        return new UserResponseDTO(
            user.getId(),
            user.getUsername(),
            user.getEmail(),
            user.getNickname(),
            user.getPersonalMessage(),
            user.getProfilePicture(),
            user.getRole()
        );
    }
}