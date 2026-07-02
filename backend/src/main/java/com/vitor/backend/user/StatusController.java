package com.vitor.backend.user;

import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
public class StatusController {

    private final PresenceService presenceService;

    @GetMapping("/status")
    public Map<String, String> getStatuses() {

        return presenceService
                .getAllStatuses()
                .entrySet()
                .stream()
                .collect(
                        Collectors.toMap(
                                Map.Entry::getKey,
                                entry -> entry
                                        .getValue()
                                        .name()
                        )
                );
    }
}