package com.vitor.backend.auth;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.vitor.backend.auth.dto.LoginRequest;
import com.vitor.backend.auth.dto.LoginResponseDTO;
import com.vitor.backend.auth.dto.RegisterRequest;
import com.vitor.backend.user.User;
import com.vitor.backend.user.dto.UserResponseDTO;

import lombok.RequiredArgsConstructor;

@RestController

@RequestMapping("/auth")

@RequiredArgsConstructor

public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")

    @ResponseStatus(HttpStatus.CREATED)

    public void register(
            @RequestBody
            RegisterRequest request
    ) {
        authService.register(request);
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(
            @RequestBody LoginRequest data
    ) {

        LoginResponseDTO response =
                authService.login(data);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/me")
    public UserResponseDTO me(Authentication authentication) {

        User user = (User) authentication.getPrincipal();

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