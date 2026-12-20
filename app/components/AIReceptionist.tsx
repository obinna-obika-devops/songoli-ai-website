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

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  function getResponse(question: string) {
    const text = question.toLowerCase();
    if (/founder|owner|owns|ows|ceo|who started|who founded/.test(text)) {
      return "Songoli AI was founded by Obinna Obika, a technology professional with experience in DevOps, cloud engineering, artificial intelligence and business automation.";
    }

    if (/book|appointment|consultation|schedule/.test(text)) {
      return "We would be happy to discuss your business needs. This is a demonstration, so live appointment booking is not yet available.";
    }

    if (/price|cost|pricing|quote/.test(text)) {
      return "Our pricing depends on your business needs and project requirements. We can discuss a solution that fits your budget.";
    }

    if (/receptionist|chatbot/.test(text)) {
      return "Our virtual receptionists are designed to answer customer questions, assist with appointment scheduling and support businesses around the clock.";
    }

    if (/cloud|devops|azure|aws/.test(text)) {
      return "Songoli AI offers cloud infrastructure, DevOps automation, CI/CD, Kubernetes and infrastructure management solutions.";
    }

    if (/automation|workflow/.test(text)) {
      return "We help businesses automate repetitive tasks, simplify workflows and reduce manual operations.";
    }

    if (/mlops|llmops|machine learning/.test(text)) {
      return "We help businesses deploy, monitor and manage machine learning and generative AI systems.";
    }

    if (/service|offer|company/.test(text)) {
      return "We offer Agentic AI, Business Automation, Cloud and DevOps, MLOps and LLMOps, AI Receptionists and AI Consulting.";
    }

    if (/contact|email|phone|human/.test(text)) {
      return "Our live contact and consultation system is coming soon. Please explore our services in the meantime.";
    }

    if (/thank/.test(text)) {
      return "You are welcome! Thank you for visiting Songoli AI.";
    }

    if (/\b(hello|hi|hey)\b/.test(text)) {
      return "Hello! How can Songoli AI help your business today?";
    }

    return "I can help you learn about our services, automation, cloud solutions, pricing and consultations. What would you like to know?";
  }

  function sendMessage(value: string) {
    const question = value.trim();

    if (!question) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", text: question },
      { role: "assistant", text: getResponse(question) },
    ]);

    setInput("");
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

            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="text-2xl"
            >
              ×
            </button>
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