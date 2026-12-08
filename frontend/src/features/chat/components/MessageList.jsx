"use client";

import { useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { formatDay } from "@/utils/time";
import MessageItem from "./MessageItem";

export default function MessageList({ messages }) {
  const { username } = useAuth();
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  if (!messages.length) {
    return (
      <div className="empty-conversation">
        <span className="empty-conversation-icon"><MessageCircle size={22} /></span>
        <h2>It’s a little quiet in here.</h2>
        <p>Start the conversation. The best ones usually begin with hello.</p>
      </div>
    );
  }

  let currentDay = "";
  return (
    <div className="message-list" aria-live="polite" aria-relevant="additions">
      {messages.map((message) => {
        const day = new Date(message.timestamp).toDateString();
        const showDay = day !== currentDay;
        currentDay = day;
        return (
          <div key={message.id}>
            {showDay && <div className="day-divider"><span>{formatDay(message.timestamp)}</span></div>}
            <MessageItem message={message} own={message.from === username} />
          </div>
        );
      })}
      <div ref={bottomRef} />
    </div>
  );
}
