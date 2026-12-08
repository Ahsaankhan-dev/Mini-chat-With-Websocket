"use client";

import { useState } from "react";
import { Radio, Send } from "lucide-react";
import { useChat } from "../hooks/useChat";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";

export default function BroadcastModal({ open, onClose }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const { sendBroadcast, status } = useChat();

  function handleSubmit(event) {
    event.preventDefault();
    if (!text.trim()) {
      setError("Write an announcement before sending.");
      return;
    }
    if (status !== "connected") {
      setError("Reconnect before sending an announcement.");
      return;
    }
    setSending(true);
    if (sendBroadcast(text)) {
      setText("");
      setError("");
      onClose();
    } else {
      setError("The announcement could not be sent. Please try again.");
    }
    setSending(false);
  }

  return (
    <Modal open={open} onClose={onClose} title="Send an announcement">
      <form className="broadcast-form" onSubmit={handleSubmit}>
        <p className="broadcast-explainer"><Radio size={16} /> This message will reach everyone who’s online.</p>
        <label className="field-label" htmlFor="broadcast-text">Your message</label>
        <textarea
          id="broadcast-text"
          className="broadcast-textarea"
          rows={5}
          maxLength={1000}
          placeholder="Share something worth everyone knowing…"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setError("");
          }}
          autoFocus
        />
        {error && <p className="field-error" role="alert">{error}</p>}
        <div className="broadcast-footer">
          <span>{text.length}/1000</span>
          <Button type="submit" disabled={sending || status !== "connected"}>
            <Send size={15} /> Send to everyone
          </Button>
        </div>
      </form>
    </Modal>
  );
}
