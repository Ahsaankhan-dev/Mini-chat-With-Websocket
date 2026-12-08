"use client";

import { useEffect } from "react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import LoginForm from "@/features/auth/components/LoginForm";

export default function LoginPage() {
  const { username, loading } = useAuth();

  useEffect(() => {
    if (!loading && username) window.location.replace("/chat");
  }, [loading, username]);

  if (loading || username) {
    return <main className="page-loading" aria-label="Loading"><span className="loading-mark" /></main>;
  }
  return <LoginForm />;
}
