"use client";

import { useRef, useState } from "react";
import { ArrowUp, Paperclip } from "lucide-react";
import { useChat } from "../hooks/useChat";

export default function MessageInput() {
  const [text, setText] = useState("");
  const { sendMessage, status } = useChat();
  const textareaRef = useRef(null);

  function submit() {
    if (!text.trim() || status !== "connected") return;
    if (sendMessage(text)) {
      setText("");
      if (textareaRef.current) textareaRef.current.style.height = "auto";
    }
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submit();
    }
  }

  function handleChange(event) {
    setText(event.target.value);
    event.target.style.height = "auto";
    event.target.style.height = `${Math.min(event.target.scrollHeight, 144)}px`;
  }

  return (
    <div className="composer-wrap">
      <div className="composer">
        <button className="composer-attach" type="button" aria-label="Attachments are not available yet" disabled title="Attachments are not available yet">
          <Paperclip size={17} />
        </button>
        <textarea
          ref={textareaRef}
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          rows={1}
          maxLength={4000}
          placeholder="Write a message…"
          aria-label="Write a message"
          disabled={status !== "connected"}
        />
        <button
          type="button"
          className="send-button"
          onClick={submit}
          disabled={!text.trim() || status !== "connected"}
          aria-label="Send message"
          title={status === "connected" ? "Send message" : "Waiting for connection"}
        >
          <ArrowUp size={18} strokeWidth={2.4} />
        </button>
      </div>
      <div className="composer-hint">
        <span><kbd>↵</kbd> to send <span className="hint-divider">·</span> <kbd>⇧ ↵</kbd> for a new line</span>
        <span>{text.length > 0 ? `${text.length}/4000` : "Keep it kind."}</span>
      </div>
    </div>
  );
}
