import { useEffect, useRef, useState } from "react";
import {
  Bot,
  X,
  Send,
  MessageCircle,
  ExternalLink,
  Minimize2,
} from "lucide-react";
import "./VinodChatbot.css";

type Message = {
  id: number;
  sender: "bot" | "user";
  text: string;
  link?: string;
  linkLabel?: string;
};

const suggestions = [
  "Tell me about Vinod",
  "What are his technical skills?",
  "Tell me about NEXUS AI",
  "Show me his experience",
  "How can I contact him?",
];

const knowledge = [
  {
    keywords: ["hello", "hi", "hey", "start"],
    answer:
      "Hello! 👋 I'm Vinod AI, your guide to Vinod Kumar's portfolio. Ask me about his experience, skills, projects or how to contact him.",
  },

  {
    keywords: ["tcs", "tata consultancy", "tcs ion"],
    answer:
      "Vinod worked at Tata Consultancy Services as an Associate Software Engineer. He contributed to the TCS iON Online Examination and Application Management Platform, working on web application development, dynamic forms, client-side validations, candidate registration, application processing, defect fixes and production support.",
    link: "#experience",
    linkLabel: "View TCS Experience",
  },
  {
    keywords: [
      "react",
      "node",
      "node.js",
      "typescript",
      "python",
      "fastapi",
      "postgresql",
    ],
    answer:
      "Yes! Vinod has full-stack development experience with React.js, JavaScript, TypeScript and Node.js, along with Python, FastAPI and PostgreSQL. He has used these technologies across enterprise applications and personal projects.",
    link: "#skills",
    linkLabel: "Explore Technical Skills",
  },
  {
    keywords: ["about", "who is vinod", "introduce", "background", "profile"],
    answer:
      "Vinod Kumar is a Senior Full Stack Engineer based in Bengaluru, India, with 5+ years of experience building and maintaining web applications and enterprise software. His core technologies include React.js, Node.js, TypeScript, Python and FastAPI.",
    link: "#about",
    linkLabel: "Explore About",
  },
  {
    keywords: ["skill", "technology", "tech stack", "programming", "language"],
    answer:
      "Vinod's technical toolkit includes React.js, TypeScript, JavaScript, Redux, Node.js, Python, FastAPI, REST APIs, PostgreSQL, SQLAlchemy, Docker, Azure DevOps, Jenkins and Pytest.",
    link: "#skills",
    linkLabel: "Explore Skills",
  },
  {
    keywords: ["experience", "career", "job", "company", "work history"],
    answer:
      "Vinod's professional journey includes Infinite Computer Solutions, Techno Consulting Services, Tata Consultancy Services and KatVTech. His work covers enterprise applications, logistics systems, web development and production engineering.",
    link: "#experience",
    linkLabel: "View Experience",
  },
  {
    keywords: ["nexus", "workflow", "ai project"],
    answer:
      "NEXUS AI is Vinod's personal enterprise workflow management platform. It includes organization tenancy, role-based access control, human-in-the-loop approvals, execution pause/resume, audit logging and dashboards. Its stack includes React, TypeScript, FastAPI and PostgreSQL.",
    link: "https://github.com/vinod0197/NEXUS-AI",
    linkLabel: "View NEXUS AI on GitHub",
  },
  {
    keywords: ["project", "projects", "portfolio work", "built"],
    answer:
      "Vinod's portfolio showcases NEXUS AI, RGA enterprise applications, a Logistics Management System, the TCS iON platform and Docopot, an experimental document and PDF utility application.",
    link: "#projects",
    linkLabel: "Explore Projects",
  },
  {
    keywords: ["resume", "cv", "download"],
    answer: "You can download Vinod's resume directly from the portfolio.",
    link: "#resume",
    linkLabel: "Go to Resume",
  },
  {
    keywords: ["contact", "email", "hire", "reach", "connect"],
    answer:
      "You can contact Vinod by email at vinodzeroone@gmail.com or connect with him on LinkedIn.",
    link: "mailto:vinodzeroone@gmail.com?subject=Portfolio%20Enquiry",
    linkLabel: "Email Vinod",
  },
  {
    keywords: ["github", "source code", "repository", "repo"],
    answer:
      "You can explore Vinod's public repositories and personal projects on GitHub.",
    link: "https://github.com/vinod0197",
    linkLabel: "Visit GitHub",
  },
  {
    keywords: ["linkedin", "social"],
    answer: "You can connect with Vinod through his LinkedIn profile.",
    link: "https://www.linkedin.com/in/vinod-kumar-bba69b183/",
    linkLabel: "Visit LinkedIn",
  },
  {
    keywords: [
      "infinite",
      "infinite computer solutions",
      "current company",
      "current role",
      "current job",
    ],
    answer:
      "Vinod is currently working as a Senior Software Engineer at Infinite Computer Solutions. His work involves full-stack application development using React.js and Node.js, contributing to enterprise software solutions.",
    link: "#experience",
    linkLabel: "View Infinite Experience",
  },
  {
    keywords: ["techno", "techno consulting", "techno consulting services"],
    answer:
      "Vinod worked at Techno Consulting Services from December 2023 to July 2025. This role forms part of his professional experience in software development and enterprise applications.",
    link: "#experience",
    linkLabel: "View Techno Experience",
  },
  {
    keywords: [
      "projects",
      "project",
      "portfolio projects",
      "personal projects",
      "work samples",
      "built",
      "developed",
    ],
    answer:
      "Vinod has worked on enterprise applications and personal projects, including NEXUS AI, an enterprise workflow management platform. You can explore his projects in the portfolio.",
    link: "#projects",
    linkLabel: "Explore Projects",
  },
  {
    keywords: [
      "skills",
      "skill",
      "technologies",
      "technology",
      "tech stack",
      "technical skills",
      "programming languages",
      "what can he do",
      "what does he know",
    ],
    answer:
      "Vinod's technical skills include React.js, JavaScript, TypeScript, Node.js, Python, FastAPI, PostgreSQL, REST APIs, Redux, Docker and cloud technologies. His main focus is full-stack application development.",
    link: "#skills",
    linkLabel: "Explore Technical Skills",
  },
];

const welcomeMessage: Message = {
  id: 1,
  sender: "bot",
  text: "Hi! I'm Vinod AI 👋 I can help you explore Vinod's skills, experience, projects and professional background. What would you like to know?",
};

function getResponse(question: string) {
  const normalized = question
    .toLowerCase()
    .replace(/[^a-z0-9.#\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const words = normalized.split(" ");

  // Handle greetings only when the message is actually a greeting.
  const greetingWords = ["hi", "hello", "hey", "start"];

  if (words.length <= 3 && words.some((word) => greetingWords.includes(word))) {
    return {
      text: "Hello! 👋 I'm Vinod AI, your guide to Vinod Kumar's portfolio. Ask me about his experience, skills, projects or how to contact him.",
    };
  }

  // Find all matching knowledge entries.
  const matches = knowledge
    .map((item) => {
      const matchedKeywords = item.keywords.filter((keyword) => {
        const normalizedKeyword = keyword
          .toLowerCase()
          .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        const regex = new RegExp(`(^|\\s)${normalizedKeyword}(?=\\s|$)`);

        return regex.test(normalized);
      });

      return {
        item,
        score: matchedKeywords.reduce(
          (highest, keyword) => Math.max(highest, keyword.length),
          0,
        ),
      };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score);

  const match = matches[0]?.item;

  if (match) {
    return {
      text: match.answer,
      link: match.link,
      linkLabel: match.linkLabel,
    };
  }

  return {
    text: "I couldn't find an exact answer to that in my portfolio knowledge. You can explore the sections below or contact Vinod directly for more information.",
    link: "#contact",
    linkLabel: "Contact Vinod",
  };
}

export default function VinodChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([welcomeMessage]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;

    const userMessage: Message = {
      id: Date.now(),
      sender: "user",
      text: trimmed,
    };

    const response = getResponse(trimmed);

    const botMessage: Message = {
      id: Date.now() + 1,
      sender: "bot",
      text: response.text,
      link: response.link,
      linkLabel: response.linkLabel,
    };

    setMessages((previous) => [...previous, userMessage, botMessage]);
    setInput("");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(input);
  };

  const openLink = (link: string) => {
    if (link.startsWith("#")) {
      document.querySelector(link)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setIsOpen(false);
      return;
    }

    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="vinod-chatbot">
      {isOpen && (
        <section className="vinod-chat-window" aria-label="Vinod AI chat">
          <header className="vinod-chat-header">
            <div className="vinod-chat-avatar">
              <Bot size={22} />
            </div>

            <div className="vinod-chat-heading">
              <strong>Vinod AI</strong>
              <span>
                <i /> Portfolio Assistant
              </span>
            </div>

            <button
              className="vinod-chat-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <Minimize2 size={18} />
            </button>
          </header>

          <div className="vinod-chat-messages" aria-live="polite">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`vinod-message vinod-message-${message.sender}`}
              >
                {message.sender === "bot" && (
                  <span className="vinod-message-avatar">
                    <Bot size={15} />
                  </span>
                )}

                <div className="vinod-message-content">
                  <p>{message.text}</p>

                  {message.link && (
                    <button
                      className="vinod-chat-link"
                      onClick={() => openLink(message.link!)}
                    >
                      {message.linkLabel}
                      <ExternalLink size={13} />
                    </button>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="vinod-chat-suggestions">
            <span>TRY ASKING</span>
            <div>
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => sendMessage(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>

          <form className="vinod-chat-form" onSubmit={handleSubmit}>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask me something..."
              aria-label="Message Vinod AI"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message"
            >
              <Send size={17} />
            </button>
          </form>

          <div className="vinod-chat-footer">
            Powered by Vinod's portfolio knowledge
          </div>
        </section>
      )}

      <button
        className={`vinod-chat-toggle ${isOpen ? "chat-toggle-open" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close Vinod AI" : "Chat with Vinod AI"}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={25} />}
        {!isOpen && <span>Ask Vinod AI</span>}
      </button>
    </div>
  );
}
