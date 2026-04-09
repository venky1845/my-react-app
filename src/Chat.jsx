import { useState } from "react";
import "./Chat.css";

export default function Chat() {
    // State 1: stores what the user is currently typing
    const [inputValue, setInputValue] = useState("");

    // State 2: stores all sent messages as an array
    const [messages, setMessages] = useState([]);

    // Runs when Send button is clicked
    function handleSendMessage() {
        if (inputValue.trim() === "") return;
        setMessages([...messages, inputValue]);
        setInputValue("");
    }

    // Also send when Enter key is pressed
    function handleKeyDown(e) {
        if (e.key === "Enter") {
            handleSendMessage();
        }
    }
    const date = new Date();
    const hours = date.getHours();
    const min = date.getMinutes();


    return (
        <div className="chat-app">

            {/* ── Top Bar ── */}
            <div className="chat-topbar">
                <div className="topbar-left">
                    <div className="topbar-avatar">MC</div>
                    <div className="topbar-info">
                        <span className="topbar-name">Mini Chat</span>
                        <span className="topbar-status">
                            <span className="status-dot"></span> Online
                        </span>
                    </div>
                </div>
                <div className="topbar-count">
                    {messages.length > 0 && (
                        <span className="count-badge">{messages.length} msg{messages.length > 1 ? "s" : ""}</span>
                    )}
                </div>
            </div>

            {/* ── Messages Area ── */}
            <div className="chat-messages">

                {/* Welcome screen when no messages */}
                {messages.length === 0 && (
                    <div className="welcome-card">
                        <div className="welcome-icon">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                                <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="#667eea" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <p className="welcome-title">Start a Conversation</p>
                        <p className="welcome-sub">Type your first message below and press Send.</p>
                    </div>
                )}


                {/* Loop through and display each message */}
                {messages.map((msg, index) => (
                    <div className="message-row" key={index}>
                        <div className="message-avatar">Me</div>
                        <div className="message-bubble">
                            <p className="message-text">{msg}</p>
                            <span className="message-meta">{hours}:{min}</span>
                        </div>
                    </div>
                ))}

            </div>

            {/* ── Bottom Input Area ── */}
            <div className="chat-inputarea">
                <input
                    className="chat-input"
                    type="text"
                    placeholder="Type a message and press Enter or Send..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <button
                    className={`send-btn ${inputValue.trim() === "" ? "send-btn-disabled" : ""}`}
                    onClick={handleSendMessage}
                >
                    Send
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                        <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
            </div>

        </div>
    );
}