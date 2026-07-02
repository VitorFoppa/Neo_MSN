package com.vitor.backend.friendship;

import java.util.List;
import java.util.UUID;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.vitor.backend.friendship.dto.FriendRequestDTO;
import com.vitor.backend.friendship.dto.FriendshipResponseDTO;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/friends")
@RequiredArgsConstructor
public class FriendshipController {

    private final FriendshipService friendshipService;

    @PostMapping("/request")
    public void sendRequest(
            @RequestBody FriendRequestDTO request,
            Authentication authentication
    ) {
        friendshipService.sendRequest(
                request,
                authentication
        );
    }

    @GetMapping("/requests")
    public List<FriendshipResponseDTO>
    getRequests(
            Authentication authentication
    ) {
        return friendshipService.getRequests(
                authentication
        );
    }

    @PostMapping("/accept/{id}")
    public void accept(
            @PathVariable UUID id,
            Authentication authentication
    ) {
        friendshipService.acceptRequest(
                id,
                authentication
        );
    }

    @PostMapping("/reject/{id}")
    public void reject(
            @PathVariable UUID id,
            Authentication authentication
    ) {
        friendshipService.rejectRequest(
                id,
                authentication
        );
    }

    @GetMapping
    public List<FriendshipResponseDTO>
    getFriends(
            Authentication authentication
    ) {
        return friendshipService.getFriends(
                authentication
        );
    }

    @GetMapping("/online")
        public List<String> getOnlineFriends(
                Authentication authentication
        ) {
        return friendshipService.getOnlineFriends(
                authentication
        );
        }
}