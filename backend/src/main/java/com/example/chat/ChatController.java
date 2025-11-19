package com.example.chat;

import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
public class ChatController {

  private final SimpMessagingTemplate messagingTemplate;

  public ChatController(SimpMessagingTemplate messagingTemplate) {
    this.messagingTemplate = messagingTemplate;
  }

  // client sends to /app/chat/{roomId}
  @MessageMapping("/chat/{roomId}")
  public void sendMessage(@DestinationVariable String roomId, @Payload ChatMessage msg) {
    messagingTemplate.convertAndSend("/topic/room-" + roomId, msg);
  }
}
// mvn spring-boot:run
// npm run dev