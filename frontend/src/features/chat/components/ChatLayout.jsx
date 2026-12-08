"use client";

import { useState } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { useChat } from "../hooks/useChat";
import Sidebar from "./Sidebar";
import ChatHeader from "./ChatHeader";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import BroadcastModal from "./BroadcastModal";

export default function ChatLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [broadcastOpen, setBroadcastOpen] = useState(false);
  const { messages, serverError, status } = useChat();

  return (
    <main className="chat-app">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <section className="chat-main">
        <ChatHeader
          onMenuClick={() => setSidebarOpen(true)}
          onBroadcastClick={() => setBroadcastOpen(true)}
        />
        {serverError && (
          <div className="server-error" role="alert">
            <AlertCircle size={16} />
            <span>{serverError}</span>
            <button type="button" onClick={() => window.location.reload()} aria-label="Reconnect">
              <RefreshCw size={14} /> Retry
            </button>
          </div>
        )}
        {status === "unavailable" && (
          <div className="connection-notice" role="status">
            Unable to reach the chat server. Check your connection and refresh to retry.
          </div>
        )}
        <MessageList messages={messages} />
        <MessageInput />
      </section>
      <BroadcastModal open={broadcastOpen} onClose={() => setBroadcastOpen(false)} />
    </main>
  );
}
