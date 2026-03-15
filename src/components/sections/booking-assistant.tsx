"use client";

import { FormEvent, useState, useTransition } from "react";
import { Bot, MessageCircle, PanelRightClose, Send, X } from "lucide-react";
import { clinicInfo, services } from "@/lib/site-data";
import { cn } from "@/lib/utils";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const quickPrompts = [
  "I want to book a Hydrafacial appointment",
  "Which service helps with stretch marks?",
  "Book a 15-minute laser hair reduction slot",
];

export function BookingAssistant({
  isOpen,
  onOpenChange,
}: {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: `Hi, I am the ${clinicInfo.name} booking assistant. I can help with our services and book 15-minute appointments only.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [isPending, startTransition] = useTransition();

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const nextMessages = [...messages, { role: "user" as const, content: trimmed }];
    setMessages(nextMessages);
    setInput("");

    startTransition(async () => {
      try {
        const response = await fetch("/api/assistant", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ messages: nextMessages }),
        });

        const data = (await response.json()) as { reply?: string };
        setMessages((current) => [
          ...current,
          {
            role: "assistant",
            content:
              data.reply ??
              "I can help with service questions and 15-minute booking requests only.",
          },
        ]);
      } catch {
        setMessages((current) => [
          ...current,
          {
            role: "assistant",
            content:
              "The booking assistant is temporarily unavailable. Please ask again in a moment.",
          },
        ]);
      }
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      <button
        onClick={() => onOpenChange(!isOpen)}
        className={cn(
          "fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[80] inline-flex items-center gap-3 rounded-full bg-[#C9A86C] px-4 sm:px-5 py-3 text-white shadow-2xl hover:bg-[#A8894F] transition-all max-w-[calc(100vw-2rem)]",
          isOpen && "lg:right-[446px]"
        )}
      >
        {isOpen ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
        <span className="font-medium whitespace-nowrap">Chat to Book</span>
      </button>

      <div
        className={cn(
          "fixed inset-y-0 right-0 z-[75] w-full sm:w-[420px] bg-white border-l border-[#E8DDD4] shadow-[0_10px_50px_rgba(0,0,0,0.12)] transition-transform duration-300 ease-out flex flex-col",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="bg-[#2C2C2C] px-5 py-5 text-white shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3 min-w-0">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h2 className="font-serif text-2xl leading-tight">{clinicInfo.name} Assistant</h2>
                <p className="text-sm text-white/70 leading-snug">
                  Service questions and 15-minute booking only
                </p>
              </div>
            </div>
            <button
              onClick={() => onOpenChange(false)}
              className="hidden lg:inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors shrink-0"
              aria-label="Close assistant"
            >
              <PanelRightClose className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto bg-[#FCFAF7] px-4 py-4">
          <div className="mb-4 rounded-2xl border border-[#E8DDD4] bg-white p-4 text-sm text-[#6B6B6B] leading-relaxed break-words">
            Supported services: {services.map((service) => service.name).join(", ")}
          </div>

          <div className="space-y-3">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={cn(
                  "max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed break-words",
                  message.role === "assistant"
                    ? "bg-white text-[#2C2C2C] border border-[#E8DDD4]"
                    : "ml-auto bg-[#C9A86C] text-white"
                )}
              >
                {message.content}
              </div>
            ))}
            {isPending && (
              <div className="max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed bg-white text-[#2C2C2C] border border-[#E8DDD4] break-words">
                Thinking about your service question or booking request...
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-[#E8DDD4] bg-white px-4 py-4 shrink-0">
          <div className="mb-3 flex flex-wrap gap-2 max-h-28 overflow-y-auto pr-1">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => sendMessage(prompt)}
                className="max-w-full rounded-full border border-[#E8DDD4] px-3 py-2 text-xs text-[#4A4A4A] hover:border-[#C9A86C] hover:text-[#C9A86C] transition-colors break-words text-left"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about a service or share booking details..."
              className="min-w-0 flex-1 rounded-full border border-[#E8DDD4] px-4 py-3 text-sm focus:outline-none focus:border-[#C9A86C]"
            />
            <button
              type="submit"
              disabled={isPending}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#C9A86C] text-white hover:bg-[#A8894F] transition-colors disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
