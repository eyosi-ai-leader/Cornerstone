// src/components/Chatbot_AI/ChatMessage.jsx
import ChatbotIcon from "./ChatbotIcon";

export default function ChatMessage({ message }) {
  const isUser = message.role === "user";

  return (
    <div className={`cb-message ${isUser ? "cb-user" : "cb-bot"}`}>
      {!isUser && <ChatbotIcon />}
      <p className={`cb-text ${message.isError ? "cb-error" : ""}`}>
        {message.content}
      </p>
    </div>
  );
}