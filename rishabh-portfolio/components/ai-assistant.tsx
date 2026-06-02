"use client";

import * as React from "react";
import { Bot, X, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { profile } from "@/content/profile";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import { education } from "@/content/education";
import { certifications } from "@/content/certifications";

/* ------------------------------------------------------------------ */
/*  Knowledge base – flat lookup from portfolio data                  */
/* ------------------------------------------------------------------ */

type QA = { keywords: string[]; answer: string };

const knowledgeBase: QA[] = [
  // Identity
  {
    keywords: ["who", "about", "introduce", "tell me about", "yourself"],
    answer: `${profile.name} is an ${profile.role} based in ${profile.location}. ${profile.subtitle}`,
  },
  // Contact
  {
    keywords: ["email", "contact", "reach", "mail"],
    answer: `You can reach Rishabh at ${profile.email}. He's also on LinkedIn: ${profile.linkedin}`,
  },
  {
    keywords: ["phone", "call", "number"],
    answer: `Rishabh's phone number is ${profile.phone}.`,
  },
  {
    keywords: ["linkedin"],
    answer: `Connect with Rishabh on LinkedIn: ${profile.linkedin}`,
  },
  {
    keywords: ["github", "code", "repos"],
    answer: `Check out Rishabh's GitHub: ${profile.github}`,
  },
  // Availability
  {
    keywords: ["available", "hire", "hiring", "open", "remote", "relocate", "roles"],
    answer: `Rishabh is currently ${profile.availability}. He's based in ${profile.location}. Feel free to reach out at ${profile.email}!`,
  },
  // Experience
  {
    keywords: ["experience", "work", "wizcoder", "job", "career", "company"],
    answer: experience
      .map((r) => `• ${r.role} @ ${r.company} (${r.period})${r.location ? ` — ${r.location}` : ""}`)
      .join("\n"),
  },
  // Projects
  {
    keywords: ["project", "built", "portfolio", "railway", "medical", "chatbot", "legal"],
    answer: projects
      .filter((p) => p.featured)
      .map((p) => `• ${p.name}: ${p.tagline} [${p.stack.slice(0, 4).join(", ")}]`)
      .join("\n"),
  },
  // Skills
  {
    keywords: ["skill", "stack", "tool", "technology", "tech", "language", "framework", "python", "pytorch", "fastapi", "langchain"],
    answer: skills.map((g) => `${g.label}: ${g.items.join(", ")}`).join("\n"),
  },
  // Education
  {
    keywords: ["education", "degree", "college", "university", "study", "b.tech", "btech"],
    answer: education.map((e) => `${e.degree} in ${e.field} — ${e.institution}${e.location ? `, ${e.location}` : ""} (${e.period})${e.gpa ? ` | ${e.gpa}` : ""}`).join("\n"),
  },
  // Certifications
  {
    keywords: ["certification", "certificate", "credential"],
    answer: certifications.map((c) => `• ${c.name}${c.issuer ? ` — ${c.issuer}` : ""}${c.year ? ` (${c.year})` : ""}`).join("\n"),
  },
  // Resume
  {
    keywords: ["resume", "cv", "download"],
    answer: `You can view and download Rishabh's resume at: ${profile.siteUrl}/resume.pdf`,
  },
];

function findAnswer(query: string): string {
  const q = query.toLowerCase();
  for (const entry of knowledgeBase) {
    if (entry.keywords.some((k) => q.includes(k))) {
      return entry.answer;
    }
  }
  return `Great question! I don't have a specific answer for that, but you can reach Rishabh directly at ${profile.email} — he'd be happy to chat.`;
}

/* ------------------------------------------------------------------ */
/*  Suggested prompts                                                 */
/* ------------------------------------------------------------------ */

const suggestedPrompts = [
  "What projects has Rishabh built?",
  "What's his tech stack?",
  "Tell me about his experience",
  "Is he open to new roles?",
];

/* ------------------------------------------------------------------ */
/*  Types                                                             */
/* ------------------------------------------------------------------ */

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export function AiAssistant() {
  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: `Hi! I'm Rishabh's AI portfolio assistant. Ask me about his experience, projects, skills, or anything else! 👋`,
    },
  ]);
  const [input, setInput] = React.useState("");
  const [isTyping, setIsTyping] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = React.useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  React.useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleSubmit = React.useCallback(
    (query: string) => {
      if (!query.trim()) return;

      const userMsg: Message = {
        id: `u-${Date.now()}`,
        role: "user",
        content: query.trim(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setIsTyping(true);

      // Simulated "thinking" delay for realism
      setTimeout(() => {
        const answer = findAnswer(query);
        const botMsg: Message = {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: answer,
        };
        setMessages((prev) => [...prev, botMsg]);
        setIsTyping(false);
      }, 600 + Math.random() * 400);
    },
    []
  );

  return (
    <>
      {/* Floating Action Button */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            type="button"
            onClick={() => setOpen(true)}
            className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_8px_32px_rgba(59,130,246,0.4)] transition-transform hover:scale-110 active:scale-95"
            aria-label="Open AI Assistant"
          >
            <Bot className="h-6 w-6" />
            {/* Pulse ring */}
            <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-20" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-6 right-6 z-50 flex h-[520px] w-[380px] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl shadow-black/40 sm:w-[400px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Ask AI</p>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                    Portfolio Assistant
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-accent hover:text-foreground"
                aria-label="Close chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "flex",
                    msg.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[85%] rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed whitespace-pre-line",
                      msg.role === "user"
                        ? "rounded-br-md bg-primary text-primary-foreground"
                        : "rounded-bl-md border border-border bg-card text-foreground"
                    )}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-border bg-card px-4 py-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:0ms]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:300ms]" />
                  </div>
                </motion.div>
              )}

              {/* Suggested prompts (only show at beginning) */}
              {messages.length <= 1 && (
                <div className="mt-2 space-y-1.5">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground px-1">
                    Try asking:
                  </p>
                  {suggestedPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => handleSubmit(prompt)}
                      className="block w-full rounded-xl border border-border bg-card/40 px-3 py-2 text-left text-xs text-muted-foreground transition hover:border-primary/30 hover:text-foreground hover:bg-card/80"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit(input);
              }}
              className="flex items-center gap-2 border-t border-border px-4 py-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Rishabh..."
                className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground transition disabled:opacity-40 hover:bg-primary/90"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
