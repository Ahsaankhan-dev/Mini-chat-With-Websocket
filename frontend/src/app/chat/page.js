"use client";

import { useEffect } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { ChatProvider } from "@/features/chat/context/ChatContext";
import ChatLayout from "@/features/chat/components/ChatLayout";

export default function ChatPage() {
  const { username, loading } = useAuth();

  useEffect(() => {
    if (!loading && !username) window.location.replace("/");
  }, [loading, username]);

  if (loading || !username) {
    return <main className="page-loading" aria-label="Loading"><span className="loading-mark" /></main>;
  }

  return <ChatProvider><ChatLayout /></ChatProvider>;
}
