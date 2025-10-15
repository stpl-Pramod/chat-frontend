import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./Chat.css";

export default function Chat() {
  const [message, setMessage] = useState("");
  const [chatLog, setChatLog] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async () => {
    if (!message) return;

    // Add user message
    setChatLog([...chatLog, { sender: "You", text: message }]);
    setMessage("");

    // Show typing indicator
    setIsTyping(true);

    try {
      const response = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = await response.json();

      setChatLog((prev) => [...prev, { sender: "AI", text: data.reply }]);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsTyping(false);
    }
  };

  // Copy code to clipboard
  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
    alert("Code copied to clipboard!");
  };

  const renderMessage = (text) => {
    return (
      <ReactMarkdown
        children={text}
        components={{
          code({ node, inline, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || "");
            if (!inline) {
              return (
                <div className="parent-position">
                  <button
                    onClick={() => copyToClipboard(String(children))}
                    className="position-btn btn btn-sm btn-success"
                  >
                    Copy
                  </button>
                  <SyntaxHighlighter
                    style={atomDark}
                    language={match ? match[1] : "text"}
                    PreTag="div"
                    {...props}
                  >
                    {String(children).replace(/\n$/, "")}
                  </SyntaxHighlighter>
                </div>
              );
            } else {
              return (
                <code className="bg-gray-700 text-white px-1 rounded">
                  {children}
                </code>
              );
            }
          },
        }}
      />
    );
  };

  return (
    <div className="p-1 max-w-xl mx-auto card-body border container mt-1" style={{ marginBottom: "70px" }}>
      <div
        c
        className="bg-secondary-subtle"
        style={{ minHeight: "calc(100vh - 80px)",height: "auto",  }}
      >
        <h2 className="text-2xl font-bold py-2 text-center ">Chat with Pramod</h2>
        <div className="p-4 pb-0 h-96 overflow-y-auto bg-gray-50 dark:bg-gray-800">
          {chatLog.map((entry, index) => (
            <div key={index} className="mb-3  ">
              <strong>{entry.sender} : </strong>
              {entry.sender === "AI" ? (
                renderMessage(entry.text)
              ) : (
                <span>{entry.text}</span>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="d-flex items-center gap-2 mb-2">
              <strong>AI : </strong>
              <div className="d-flex justify-content-end">
                <div className="typing-dots ">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="fixed-bottom ">
        <div className="container  bg-dark d-flex  gap-2 justify-content-center py-2 px-3 mb-1 border-top rounded">
          <input
            className="border p-2 flex-1 rounded w-100 sticky-bottom form-control-sm"
            type="text"
            placeholder="Ask Anything..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button
            className="btn btn-light rounded-circle"
            onClick={sendMessage}
          >
            <i class="bi bi-arrow-up "></i>
          </button>
        </div>
      </div>
    </div>
  );
}
