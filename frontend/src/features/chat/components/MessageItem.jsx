"use client";

import { Radio } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import { formatTime } from "@/utils/time";

export default function MessageItem({ message, own }) {
  if (message.scope === "broadcast") {
    return (
      <article className="announcement-message">
        <div className="announcement-message-icon"><Radio size={16} /></div>
        <div className="announcement-message-content">
          <div className="announcement-message-meta">
            <strong>Announcement</strong>
            <span>From {message.from}</span>
            <time dateTime={message.timestamp}>{formatTime(message.timestamp)}</time>
          </div>
          <p>{message.text}</p>
        </div>
      </article>
    );
  }

  return (
    <article className={`message-row ${own ? "message-row-own" : ""}`}>
      {!own && <Avatar name={message.from} size="sm" />}
      <div className={`message-content ${own ? "message-content-own" : ""}`}>
        <div className={`message-meta ${own ? "message-meta-own" : ""}`}>
          <strong>{own ? "You" : message.from}</strong>
          <time dateTime={message.timestamp}>{formatTime(message.timestamp)}</time>
        </div>
        <p className="message-bubble">{message.text}</p>
      </div>
      {own && <Avatar name={message.from} size="sm" />}
    </article>
  );
}
