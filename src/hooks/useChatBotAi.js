import { useState } from "react";
import { GEMINI_API_KEY } from "../utils/constants";

const useChatBotAi = () => {
  const [messages, setMessages] = useState([
    { text: "Hello! How can I assist you today?", sender: "bot" },
  ]);
  const [newMessage, setNewMessage] = useState("");

  const sendMessage = async () => {
    if (newMessage.trim() === "") return;

    const userMessage = { text: newMessage, sender: "user" };
    setMessages((prevMessages) => [...prevMessages, userMessage]);

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: newMessage }] }],
          }),
        }
      );

      const data = await response.json();
      console.log(data);

      const botResponse =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "I didn't understand that.";

      setMessages((prevMessages) => [
        ...prevMessages,
        { text: botResponse, sender: "bot" },
      ]);
    } catch (error) {
      console.error("Error fetching AI response:", error);
    }

    setNewMessage("");
  };

  return { messages, newMessage, setNewMessage, sendMessage };
};

export default useChatBotAi;
