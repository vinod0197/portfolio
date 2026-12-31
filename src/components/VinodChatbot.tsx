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
  "Can you introduce Vinod?",
  "What makes Vinod a good candidate?",
  "What are his technical skills?",
  "What is his strongest technical skill?",
  "Tell me about his latest project.",
  "Tell me about NEXUS AI",
  "What is his professional experience?",
  "Can I see his GitHub?",
  "How can I schedule an interview?",
];

const knowledge = [
  // GREETINGS
  {
    keywords: ["hello", "hi", "hey", "start"],
    answer:
      "Hello! 👋 I'm Vinod AI, your guide to Vinod Kumar's portfolio. Ask me about his experience, skills, projects or professional background.",
  },

  // ABOUT VINOD
  {
    keywords: [
      "about",
      "who is vinod",
      "introduce",
      "background",
      "profile",
      "tell me about vinod",
    ],
    answer:
      "Vinod Kumar is a Senior Full Stack Engineer based in Bengaluru, India, with 5+ years of experience building and maintaining web applications and enterprise software. His core technologies include React.js, Node.js, TypeScript, Python and FastAPI.",
    link: "#about",
    linkLabel: "Explore About",
  },

  // EDUCATION
  {
    keywords: [
      "education",
      "degree",
      "qualification",
      "college",
      "university",
      "bachelor",
      "computer science degree",
      "academic background",
    ],
    answer:
      "Vinod completed his Bachelor's degree in Computer Science from MS Engineering College, affiliated with Visvesvaraya Technological University (VTU).",
    link: "#about",
    linkLabel: "View Education",
  },

  // LOCATION
  {
    keywords: [
      "location",
      "city",
      "based",
      "where does he live",
      "where is vinod",
      "bengaluru",
      "bangalore",
    ],
    answer: "Vinod is based in Bengaluru, Karnataka, India.",
    link: "#contact",
    linkLabel: "Contact Vinod",
  },

  // PROFESSIONAL EXPERIENCE
  {
    keywords: [
      "experience",
      "career",
      "job",
      "company",
      "work history",
      "professional experience",
      "career journey",
      "previous companies",
    ],
    answer:
      "Vinod's professional journey includes Infinite Computer Solutions, Techno Consulting Services, Tata Consultancy Services and KatVTech. His work covers enterprise applications, logistics systems, web development and software engineering.",
    link: "#experience",
    linkLabel: "View Experience",
  },

  // TOTAL EXPERIENCE
  {
    keywords: [
      "years of experience",
      "total experience",
      "how experienced",
      "professional experience duration",
      "how many years",
    ],
    answer:
      "Vinod has over 5 years of professional experience in software development, working across enterprise applications, full-stack development and software engineering.",
    link: "#experience",
    linkLabel: "View Career Journey",
  },

  // INFINITE COMPUTER SOLUTIONS
  {
    keywords: [
      "infinite",
      "infinite computer solutions",
      "current company",
      "current role",
      "current job",
      "what does he do at infinite",
    ],
    answer:
      "Vinod is currently working as a Senior Software Engineer at Infinite Computer Solutions. He works in full-stack application development using React.js and Node.js, contributing to enterprise software solutions.",
    link: "#experience",
    linkLabel: "View Infinite Experience",
  },

  // TECHNO CONSULTING SERVICES
  {
    keywords: ["techno", "techno consulting", "techno consulting services"],
    answer:
      "Vinod worked at Techno Consulting Services from December 2023 to July 2025. This role forms part of his professional experience in software development and enterprise applications.",
    link: "#experience",
    linkLabel: "View Techno Experience",
  },

  // TCS
  {
    keywords: [
      "tcs",
      "tata consultancy",
      "tata consultancy services",
      "tcs ion",
    ],
    answer:
      "Vinod worked at Tata Consultancy Services as an Associate Software Engineer. He contributed to the TCS iON Online Examination and Application Management Platform, working on web application development, dynamic forms, client-side validations, candidate registration, application processing, defect fixes and production support.",
    link: "#experience",
    linkLabel: "View TCS Experience",
  },

  // KATVTECH
  {
    keywords: ["katvtech", "katv tech", "kat v tech"],
    answer:
      "Vinod previously worked at KatV Tech from July 2020 to December 2021 as part of his early professional software development experience.",
    link: "#experience",
    linkLabel: "View KatVTech Experience",
  },

  // PROFESSIONAL ROLE
  {
    keywords: [
      "job title",
      "designation",
      "professional role",
      "current designation",
      "senior software engineer",
      "full stack engineer",
      "full stack developer",
      "developer role",
    ],
    answer:
      "Vinod is a Senior Software Engineer with a full-stack development focus. He works primarily with React.js and Node.js and also has experience with Python, FastAPI and PostgreSQL.",
    link: "#experience",
    linkLabel: "View Professional Experience",
  },

  // TECHNICAL SKILLS
  {
    keywords: [
      "technical skills",
      "skills",
      "skill",
      "technologies",
      "technology",
      "tech stack",
      "programming languages",
      "what can he do",
      "what does he know",
      "what skills does he possess",
    ],
    answer:
      "Vinod's technical toolkit includes React.js, TypeScript, JavaScript, Redux, Redux Toolkit, RTK Query, Node.js, Python, FastAPI, REST APIs, PostgreSQL, SQLAlchemy, Docker, Azure DevOps, Jenkins and Pytest. His primary focus is full-stack application development.",
    link: "#skills",
    linkLabel: "Explore Technical Skills",
  },

  // FRONTEND DEVELOPMENT
  {
    keywords: [
      "frontend",
      "front end",
      "ui development",
      "user interface",
      "react development",
      "frontend technologies",
    ],
    answer:
      "Vinod has frontend development experience with React.js, JavaScript, TypeScript, Redux, Redux Toolkit, RTK Query, Vue.js, Vite, Webpack and Material UI, along with responsive web application development.",
    link: "#skills",
    linkLabel: "Explore Frontend Skills",
  },

  // BACKEND DEVELOPMENT
  {
    keywords: [
      "backend",
      "back end",
      "server side",
      "api development",
      "backend technologies",
      "node development",
    ],
    answer:
      "Vinod has backend development experience with Node.js, Python, FastAPI, REST APIs, SQLAlchemy and PostgreSQL. He has worked on backend services and enterprise application functionality.",
    link: "#skills",
    linkLabel: "Explore Backend Skills",
  },

  // DATABASES
  {
    keywords: [
      "database",
      "databases",
      "sql",
      "postgres",
      "postgresql",
      "sqlite",
      "data storage",
    ],
    answer:
      "Vinod has worked with PostgreSQL and SQLite, along with SQLAlchemy for database integration in Python applications.",
    link: "#skills",
    linkLabel: "Explore Database Skills",
  },

  // CLOUD AND DEVOPS
  {
    keywords: [
      "cloud",
      "devops",
      "docker",
      "kubernetes",
      "aws",
      "azure",
      "gcp",
      "terraform",
      "ci cd",
      "deployment",
    ],
    answer:
      "Vinod has experience and exposure to Docker, Docker Compose, Kubernetes, Helm, Terraform, AWS, Azure, GCP and CI/CD tools including Azure DevOps, GitLab and Bitbucket.",
    link: "#skills",
    linkLabel: "Explore Cloud and DevOps Skills",
  },

  // TESTING
  {
    keywords: [
      "testing",
      "unit testing",
      "automation testing",
      "jest",
      "cypress",
      "pytest",
      "test automation",
      "quality assurance",
    ],
    answer:
      "Vinod has experience with software testing tools and frameworks including Jest, Cypress and Pytest. He uses automated testing to improve application reliability.",
    link: "#skills",
    linkLabel: "Explore Testing Skills",
  },

  // ARCHITECTURE AND SECURITY
  {
    keywords: [
      "architecture",
      "system design",
      "rbac",
      "role based access",
      "authentication",
      "authorization",
      "application security",
      "multi tenancy",
      "multi tenant",
    ],
    answer:
      "Vinod has worked on enterprise application concepts including organization-level tenancy, role-based access control, authentication, authorization, workflow execution and audit logging. These capabilities are also demonstrated in his NEXUS AI project.",
    link: "#projects",
    linkLabel: "Explore NEXUS AI",
  },

  // STRONGEST TECHNICAL SKILL
  {
    keywords: [
      "strongest technical skill",
      "strongest skill",
      "best technical skill",
      "main technical strength",
      "core technical strength",
      "most skilled",
    ],
    answer:
      "Vinod's core technical strength is full-stack web development, particularly building frontend applications with React.js and connecting them with backend services using Node.js and REST APIs. He also works with Python and FastAPI.",
    link: "#skills",
    linkLabel: "Explore Technical Skills",
  },

  // WHY HIRE VINOD
  {
    keywords: [
      "good candidate",
      "why hire vinod",
      "why should we hire",
      "why hire him",
      "hire vinod",
      "suitable candidate",
      "what makes vinod",
      "why is he suitable",
    ],
    answer:
      "Vinod brings over 5 years of software development experience, full-stack expertise in React.js and Node.js, and exposure to Python, FastAPI and PostgreSQL. His enterprise application experience and personal NEXUS AI project demonstrate his ability to work across frontend, backend, workflow management, access control and application development.",
    link: "#experience",
    linkLabel: "Explore His Experience",
  },

  // PROJECTS
  {
    keywords: [
      "projects",
      "project",
      "portfolio projects",
      "personal projects",
      "portfolio work",
      "work samples",
      "built",
      "developed",
    ],
    answer:
      "Vinod's portfolio showcases NEXUS AI, RGA enterprise applications, a Logistics Management System, the TCS iON platform and Docopot, an experimental document and PDF utility application.",
    link: "#projects",
    linkLabel: "Explore Projects",
  },

  // LATEST PROJECT
  {
    keywords: [
      "latest project",
      "most recent project",
      "newest project",
      "recent project",
      "latest work",
      "current personal project",
    ],
    answer:
      "One of Vinod's latest personal projects is NEXUS AI, an enterprise workflow management platform. It includes organization tenancy, role-based access control, human-in-the-loop approvals, workflow execution, audit logging and dashboards.",
    link: "https://github.com/vinod0197/NEXUS-AI",
    linkLabel: "View NEXUS AI on GitHub",
  },

  // NEXUS AI
  {
    keywords: [
      "nexus",
      "nexus ai",
      "workflow",
      "ai project",
      "workflow management",
    ],
    answer:
      "NEXUS AI is Vinod's personal enterprise workflow management platform. It includes organization tenancy, role-based access control, human-in-the-loop approvals, execution pause/resume, audit logging and dashboards. Its stack includes React, TypeScript, FastAPI and PostgreSQL.",
    link: "https://github.com/vinod0197/NEXUS-AI",
    linkLabel: "View NEXUS AI on GitHub",
  },

  // NEXUS AI TECHNOLOGY
  {
    keywords: [
      "nexus tech stack",
      "nexus technologies",
      "how was nexus built",
      "nexus architecture",
      "nexus backend",
      "nexus frontend",
    ],
    answer:
      "NEXUS AI is built with React and TypeScript on the frontend, and Python with FastAPI on the backend. PostgreSQL is used for data persistence. The platform includes workflow execution, approvals, organization tenancy, RBAC and audit capabilities.",
    link: "https://github.com/vinod0197/NEXUS-AI",
    linkLabel: "Explore NEXUS AI Source Code",
  },

  // RESUME
  {
    keywords: ["resume", "cv", "curriculum vitae", "download resume"],
    answer:
      "You can download Vinod's resume directly from the portfolio to review his professional experience, technical skills and educational background.",
    link: "#resume",
    linkLabel: "Download Resume",
  },

  // GITHUB
  {
    keywords: [
      "github",
      "source code",
      "repository",
      "repositories",
      "repo",
      "github profile",
    ],
    answer:
      "You can explore Vinod's public repositories and personal projects on GitHub.",
    link: "https://github.com/vinod0197",
    linkLabel: "Visit GitHub",
  },

  // LINKEDIN
  {
    keywords: ["linkedin", "social", "linkedin profile"],
    answer:
      "You can connect with Vinod through his LinkedIn profile and explore his professional background.",
    link: "https://www.linkedin.com/in/vinod-kumar-bba69b183/",
    linkLabel: "Visit LinkedIn",
  },

  // INTERVIEW SCHEDULING
  {
    keywords: [
      "schedule an interview",
      "schedule interview",
      "book an interview",
      "arrange an interview",
      "interview appointment",
      "interview with vinod",
      "interview availability",
    ],
    answer:
      "To arrange an interview with Vinod, please send an email with your company name, role details and preferred interview dates. Vinod can then coordinate the next steps.",
    link: "mailto:vinodzeroone@gmail.com?subject=Interview%20Request",
    linkLabel: "Schedule an Interview",
  },

  // RECRUITMENT AND OPPORTUNITIES
  {
    keywords: [
      "open to opportunities",
      "looking for a job",
      "job opportunities",
      "recruitment",
      "career opportunities",
      "employment opportunities",
    ],
    answer:
      "For current career opportunities, interview availability and recruitment discussions, please contact Vinod directly through email or LinkedIn.",
    link: "mailto:vinodzeroone@gmail.com?subject=Career%20Opportunity",
    linkLabel: "Contact Vinod",
  },

  // SALARY AND NOTICE PERIOD
  {
    keywords: [
      "salary expectation",
      "expected salary",
      "current salary",
      "notice period",
      "joining date",
      "availability to join",
    ],
    answer:
      "For the latest information about compensation expectations, notice period or joining availability, please contact Vinod directly.",
    link: "#contact",
    linkLabel: "Contact Vinod",
  },

  // CONTACT
  {
    keywords: [
      "contact",
      "email",
      "hire",
      "reach",
      "connect",
      "contact details",
      "get in touch",
    ],
    answer:
      "You can contact Vinod by email at vinodzeroone@gmail.com or connect with him on LinkedIn.",
    link: "mailto:vinodzeroone@gmail.com?subject=Portfolio%20Enquiry",
    linkLabel: "Email Vinod",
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
