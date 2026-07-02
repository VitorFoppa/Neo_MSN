package com.vitor.backend.user;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.stereotype.Component;

@Component
public class PresenceService {

    private final Map<String, Boolean> onlineUsers =
            new ConcurrentHashMap<>();

    private final Map<String, UserStatus> statuses =
            new ConcurrentHashMap<>();

    public void connect(String userId) {

        onlineUsers.put(
                userId,
                true
        );

        UserStatus currentStatus =
                statuses.get(userId);

        if (
                currentStatus == null ||
                currentStatus == UserStatus.OFFLINE
        ) {

                statuses.put(
                        userId,
                        UserStatus.ONLINE
                );
        }
        }

    public void disconnect(String userId) {

        onlineUsers.remove(
                userId
        );

        statuses.put(
                userId,
                UserStatus.OFFLINE
        );
        }

    public void setStatus(
            String userId,
            UserStatus status
    ) {

        statuses.put(
                userId,
                status
        );
    }

    public UserStatus getStatus(
            String userId
    ) {

        return statuses.getOrDefault(
                userId,
                UserStatus.ONLINE
        );
    }

    public boolean isOnline(
            String userId
    ) {

        return onlineUsers.containsKey(
                userId
        );
    }

    public Map<String, UserStatus> getAllStatuses() {

        return statuses;
    }

    public Map<String, Boolean> getOnlineUsers() {

        return onlineUsers;
    }
}