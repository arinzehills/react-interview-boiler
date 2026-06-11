import { useState, useCallback } from "react";

export const useChat = () => {
    const [messages, setMessages] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const sendMessage = useCallback(async (text: string) => {
        // Add user message
        setMessages((prev) => [...prev, { type: "user", text }]);
        setLoading(true);

        try {
            const response = await fetch("http://localhost:8000/api/support/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: text }),
            });

            const reader = response.body?.getReader();
            const decoder = new TextDecoder();
            let botText = "";

            // Add bot message placeholder
            const botId = `bot-${Date.now()}`;
            setMessages((prev) => [...prev, { id: botId, type: "bot", text: "" }]);

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value);
                const lines = chunk.split("\n");

                for (const line of lines) {
                    if (line.startsWith("data: ")) {
                        const data = JSON.parse(line.slice(6));
                        if (data.type === "text") {
                            botText += data.content;
                            setMessages((prev) =>
                                prev.map((m) =>
                                    m.id === botId ? { ...m, text: botText } : m
                                )
                            );
                        }
                    }
                }
            }
            setLoading(false);
        } catch (error) {
            console.error(error);
            setMessages((prev) => [...prev, { type: "error", text: "Error occurred" }]);
            setLoading(false);
        }
    }, []);

    return { messages, loading, sendMessage };
};