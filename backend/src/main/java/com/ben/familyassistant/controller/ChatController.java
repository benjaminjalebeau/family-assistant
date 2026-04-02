package com.ben.familyassistant.controller;

import com.ben.familyassistant.dto.ChatRequest;
import com.ben.familyassistant.service.GroqService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class ChatController {

    private final GroqService groqService;

    public ChatController(GroqService groqService) {
        this.groqService = groqService;
    }

    @PostMapping("/chat")
    public String chat(@RequestBody ChatRequest request) {
        return groqService.chat(request.getMessage(), request.getHistory());
    }
}
