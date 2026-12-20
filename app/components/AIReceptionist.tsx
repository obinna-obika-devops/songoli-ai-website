"use client";

import { useState, useEffect, useRef } from "react";

type Message = {
  role: "assistant" | "user";
  text: string;
};

export default function AIReceptionist() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hello! Welcome to Songoli AI. I am your virtual receptionist. How can I help you today?",
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
const [memoryLoaded, setMemoryLoaded] = useState(false);

useEffect(() => {
  try {
    const savedMessages = localStorage.getItem("songoli-chat");

    if (savedMessages) {
      const parsed = JSON.parse(savedMessages);

      if (Array.isArray(parsed)) {
        setMessages(parsed);
      }
    }
  } catch (error) {
    console.error("Failed to load chat memory:", error);
  } finally {
    setMemoryLoaded(true);
  }
}, []);

useEffect(() => {
  if (memoryLoaded) {
    try {
      localStorage.setItem(
        "songoli-chat",
        JSON.stringify(messages.slice(-20))
      );
    } catch (error) {
      console.error("Failed to save chat memory:", error);
    }
  }
}, [messages, memoryLoaded]);
  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);
  async function sendMessage(value: string) {
    const question = value.trim();

    if (!question) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", text: question },
    ]);

    setInput("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
              body: JSON.stringify({
          message: question,
          history: messages.slice(-20).map((message) => ({
            role: message.role,
            content: message.text,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      setMessages((previous) => [
        ...previous,
        { role: "assistant", text: data.reply },
      ]);
    } catch {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: "I am temporarily unavailable. Please try again shortly.",
        },
      ]);
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <section
          aria-label="Songoli AI receptionist"
          className="mb-4 flex h-[500px] max-h-[75dvh] w-[360px] max-w-[calc(100vw-48px)] flex-col overflow-hidden rounded-2xl border border-[#168AFF]/40 bg-[#071225] text-white shadow-2xl"
        >
          <header className="flex items-center justify-between bg-[#168AFF] p-4">
            <div>
              <h2 className="text-lg font-bold">Songoli AI</h2>
              <p className="text-xs text-white">
                Virtual Receptionist · Demo
              </p>
            </div>
<div className="flex items-center gap-3">
  <button
    type="button"
    onClick={() => {
      if (!window.confirm("Clear your conversation history?")) return;

      localStorage.removeItem("songoli-chat");

      setMessages([
        {
          role: "assistant",
          text: "Hello! Welcome to Songoli AI. I am your virtual receptionist. How can I help you today?",
        },
      ]);

      setInput("");
    }}
    className="text-xs text-white hover:underline"
  >
    Clear Chat
  </button>

  <button
    type="button"
    onClick={() => setIsOpen(false)}
    aria-label="Close chat"
    className="text-2xl"
  >
    ×
  </button>
</div>
            
          </header>

          <div
            aria-live="polite"
            className="flex-1 space-y-4 overflow-y-auto p-4"
          >
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "bg-[#168AFF] text-white"
                      : "bg-[#14243D] text-gray-200"
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}

            <div ref={bottomRef} />
          </div>

          <div className="flex flex-wrap gap-2 border-t border-white/10 p-3">
            {["Our services", "Pricing", "Book consultation"].map(
              (question) => (
                <button
                  key={question}
                  onClick={() => sendMessage(question)}
                  className="rounded-full border border-[#168AFF] px-3 py-1 text-xs text-[#168AFF] hover:bg-white/10"
                >
                  {question}
                </button>
              )
            )}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage(input);
            }}
            className="flex gap-2 border-t border-white/10 p-3"
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type your message..."
              aria-label="Your message"
              className="min-w-0 flex-1 rounded-lg bg-[#14243D] px-3 py-3 text-sm text-white outline-none focus:ring-1 focus:ring-[#168AFF]"
            />

            <button
              type="submit"
              disabled={!input.trim()}
              className="rounded-lg bg-[#168AFF] px-4 font-semibold text-white disabled:opacity-50"
            >
              Send
            </button>
          </form>

          <p className="pb-3 text-center text-[10px] text-gray-400">
            Powered by Songoli AI · Demo version
          </p>
        </section>
      )}

      <div className="flex justify-end">
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          className="rounded-full bg-[#168AFF] px-6 py-4 font-semibold text-white shadow-xl transition hover:bg-blue-600"
        >
          {isOpen ? "Close Chat" : "💬 Chat with Songoli AI"}
        </button>
      </div>
    </div>
  );
}