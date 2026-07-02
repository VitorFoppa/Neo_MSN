package com.vitor.backend.user;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;
import java.util.List;

import org.springframework.http.MediaType;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.multipart.MultipartFile;

import com.vitor.backend.user.dto.ProfilePictureResponse;
import com.vitor.backend.user.dto.UpdateProfileRequest;
import com.vitor.backend.user.dto.UserResponseDTO;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepository;

    @PutMapping("/users/profile")
    public void updateProfile(
            @RequestBody
            UpdateProfileRequest request,

            Authentication authentication
    ) {

        User user =
                (User) authentication.getPrincipal();

        user.setNickname(
                request.nickname()
        );

        user.setPersonalMessage(
                request.personalMessage()
        );

        userRepository.save(user);
    }

        @PostMapping(
                value = "/users/profile-picture",
                consumes = MediaType.MULTIPART_FORM_DATA_VALUE
        )
        public ProfilePictureResponse uploadProfilePicture(
                @RequestParam("file")
                MultipartFile file,

                Authentication authentication
        ) throws IOException {

        User user =
                (User) authentication.getPrincipal();

        String fileName =
                UUID.randomUUID()
                + "_"
                + file.getOriginalFilename();

        Path uploadPath =
                Paths.get(
                        "uploads/profile-pictures"
                );

        Files.createDirectories(uploadPath);

        Path destination =
                uploadPath.resolve(fileName);

        Files.copy(
                file.getInputStream(),
                destination,
                StandardCopyOption.REPLACE_EXISTING
        );

        String imageUrl =
                "/uploads/profile-pictures/"
                + fileName;

        user.setProfilePicture(imageUrl);

        userRepository.save(user);

        return new ProfilePictureResponse(
                imageUrl
        );
        }

        @GetMapping("/users/search")
        public List<UserResponseDTO> searchUsers(
                @RequestParam String q,
                Authentication authentication
        ) {

        User currentUser =
                (User) authentication.getPrincipal();

        return userRepository
                .findByUsernameContainingIgnoreCase(q)
                .stream()
                .filter(user ->
                        !user.getId().equals(
                                currentUser.getId()
                        )
                )
                .map(user -> new UserResponseDTO(
                        user.getId(),
                        user.getUsername(),
                        user.getEmail(),
                        user.getNickname(),
                        user.getPersonalMessage(),
                        user.getProfilePicture(),
                        user.getRole()
                ))
                .toList();
        }
}