package com.example.chat;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class ChatRestController {

  @GetMapping("/api/messages/sample")
  public List<ChatMessage> sample() {
    return List.of(new ChatMessage("system","all","Welcome to 1-to-1 chat demo", System.currentTimeMillis()));
  }
}
