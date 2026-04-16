import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "你好，我是你的 AI 助手。你可以先随便问我一个问题。",
    },
  ]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMessage = {
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/chat", {
        message: text,
      });

      const aiMessage = {
        role: "assistant",
        content: res.data.answer || "没有收到有效回复",
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage = {
        role: "assistant",
        content: "请求失败，请检查后端服务、接口地址或 API Key。",
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>AI 知识库问答平台</h1>

        <div style={styles.chatBox}>
          {messages.map((msg, index) => {
            const isUser = msg.role === "user";

            return (
              <div
                key={index}
                style={{
                  display: "flex",
                  justifyContent: isUser ? "flex-end" : "flex-start",
                  marginBottom: "12px",
                }}
              >
                <div
                  style={{
                    ...styles.bubble,
                    ...(isUser ? styles.userBubble : styles.aiBubble),
                  }}
                >
                  <div style={styles.roleText}>
                    {isUser ? "你" : "AI"}
                  </div>
                  <div style={styles.messageText}>{msg.content}</div>
                </div>
              </div>
            );
          })}

          {loading && (
            <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: "12px" }}>
              <div style={{ ...styles.bubble, ...styles.aiBubble }}>
                <div style={styles.roleText}>AI</div>
                <div style={styles.messageText}>正在思考中...</div>
              </div>
            </div>
          )}
        </div>

        <div style={styles.inputArea}>
          <textarea
            rows={3}
            style={styles.textarea}
            placeholder="输入你的问题，Enter 发送，Shift + Enter 换行"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            onClick={sendMessage}
            disabled={loading}
            style={styles.button}
          >
            {loading ? "发送中..." : "发送"}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f5f7fb",
    padding: "24px",
    boxSizing: "border-box",
    fontFamily: "Arial, sans-serif",
  },
  container: {
    maxWidth: "900px",
    margin: "0 auto",
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    padding: "24px",
  },
  title: {
    marginTop: 0,
    marginBottom: "20px",
    textAlign: "center",
  },
  chatBox: {
    height: "520px",
    overflowY: "auto",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "16px",
    backgroundColor: "#fafafa",
    marginBottom: "16px",
  },
  bubble: {
    maxWidth: "70%",
    padding: "12px 14px",
    borderRadius: "14px",
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
    lineHeight: 1.6,
  },
  userBubble: {
    backgroundColor: "#dbeafe",
    color: "#111827",
  },
  aiBubble: {
    backgroundColor: "#f3f4f6",
    color: "#111827",
  },
  roleText: {
    fontSize: "12px",
    fontWeight: "bold",
    marginBottom: "6px",
    opacity: 0.7,
  },
  messageText: {
    fontSize: "15px",
  },
  inputArea: {
    display: "flex",
    gap: "12px",
    alignItems: "flex-end",
  },
  textarea: {
    flex: 1,
    resize: "none",
    padding: "12px",
    fontSize: "15px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    outline: "none",
  },
  button: {
    padding: "12px 20px",
    fontSize: "15px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#2563eb",
    color: "#ffffff",
  },
};

export default App;