package com.vitor.backend.auth;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.vitor.backend.auth.dto.LoginRequest;
import com.vitor.backend.auth.dto.LoginResponseDTO;
import com.vitor.backend.auth.dto.RegisterRequest;
import com.vitor.backend.security.JwtService;
import com.vitor.backend.user.Role;
import com.vitor.backend.user.User;
import com.vitor.backend.user.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor

public class AuthService {

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;

    private final JwtService jwtService;

    public void register(RegisterRequest request) {

    User user = User.builder()
            .username(request.username())
            .email(request.email())
            .password(
                    passwordEncoder.encode(
                            request.password()
                    )
            )
            .nickname(
                    request.username()
            )
            .personalMessage("")
            .role(Role.USER)
            .build();

    userRepository.save(user);
}

    public LoginResponseDTO login(LoginRequest request) {

        User user = userRepository.findByEmail(request.email())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(request.password(), user.getPassword())) {
                throw new RuntimeException("Invalid password");
        }

        String token = jwtService.generateToken(user.getEmail());

        return new LoginResponseDTO(
        token,
        user.getId(),
        user.getUsername(),
        user.getEmail()
);
        }
}
