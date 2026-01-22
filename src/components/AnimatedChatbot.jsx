import React, { useState, useRef, useEffect } from "react";
import api from "../api/api";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import hljs from "highlight.js";
import "highlight.js/styles/github-dark.css";

export default function AnimatedChatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const msgEndRef = useRef(null);

  useEffect(() => {
    if (msgEndRef.current) {
      msgEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [msgs]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMsgs((prev) => [...prev, userMsg]);

    setInput("");
    setLoading(true);

    try {
      const token = localStorage.getItem("access_token");

      const res = await api.post(
        "/chatbot/",
        { message: userMsg.text },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const botMsg = {
        sender: "bot",
        text: res.data.response || "No response from server",
      };

      setMsgs((prev) => [...prev, botMsg]);
    } catch (err) {
      setMsgs((prev) => [
        ...prev,
        { sender: "bot", text: "⚠️ Error connecting to chatbot API." },
      ]);
    }

    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <>
      {/* Chatbot Floating Button */}
      <div className="chatbot-button" onClick={() => setOpen((prev) => !prev)}>
        <div className="orbit-ring"></div>
        <div className="chatbot-face">🤖</div>
      </div>

      {/* Chat Window */}
      {open && (
        <div className="chat-window">
          <div className="chat-header">
            <h4>Chatbot Assistant</h4>
            <button onClick={() => setOpen(false)}>✖</button>
          </div>

          <div className="chat-body">
            {msgs.map((m, idx) => (
              <div
                key={idx}
                className={`msg ${m.sender === "user" ? "user" : "bot"}`}
              >
                {/* Markdown Rendering */}
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    code({ inline, className, children, ...props }) {
                      const language = className
                        ? className.replace("language-", "")
                        : "";

                      return !inline ? (
                        <pre>
                          <code
                            className={`hljs language-${language}`}
                            dangerouslySetInnerHTML={{
                              __html: hljs.highlightAuto(
                                String(children)
                              ).value,
                            }}
                          />
                        </pre>
                      ) : (
                        <code className={className} {...props}>
                          {children}
                        </code>
                      );
                    },
                  }}
                >
                  {m.text}
                </ReactMarkdown>
              </div>
            ))}

            {loading && <div className="msg bot">⏳ Thinking...</div>}

            <div ref={msgEndRef}></div>
          </div>

          <div className="chat-input-box">
            <input
              type="text"
              placeholder="Ask something..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </>
  );
}
