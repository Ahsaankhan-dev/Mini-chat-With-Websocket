"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, MessageCircle, Radio, Users } from "lucide-react";
import { toast } from "react-toastify";
import { useAuth } from "../hooks/useAuth";
import { getAuthError } from "../services/authApi";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function LoginForm() {
  const { login, register } = useAuth();
  const router = useRouter();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (mode === "register" && !/^[a-zA-Z0-9_]{2,20}$/.test(name.trim())) {
      toast.error("Use 2–20 letters, numbers, or underscores for your name.");
      return;
    }
    if (
      mode === "register"
      && !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password)
    ) {
      toast.error("Use at least 8 characters, uppercase, lowercase, numbers and special characters for password.");
      return;
    }
    setSaving(true);

    try {
      if (mode === "register") {
        await register({ name: name.trim(), email: email.trim(), password });
      } else {
        await login({ email: email.trim(), password });
      }
      toast.success(isRegistering ? "Your account is ready!" : "Welcome back!");
      router.replace("/chat");
    } catch (requestError) {
      toast.error(getAuthError(requestError, "Unable to sign in. Please try again."));
      setSaving(false);
    }
  }

  const isRegistering = mode === "register";

  return (
    <main className="login-shell">
      <section className="login-copy">
        <a className="brand-lockup" href="/" aria-label="Mini Chat home">
          <span className="brand-mark"><MessageCircle size={19} strokeWidth={2.2} /></span>
          <span>mini<span className="brand-dot">.</span>chat</span>
        </a>
        <div className="login-intro">
          <p className="eyebrow"><span className="eyebrow-line" /> A little more connected</p>
          <h1>Good conversations<br /><span>start here.</span></h1>
          <p className="login-description">
            A quieter space for your team to share ideas, make plans, and keep the good work moving.
          </p>
          <div className="login-features" aria-label="Chat features">
            <div><Users size={17} /><span>Small groups, close-knit teams</span></div>
            <div><Radio size={17} /><span>One message, everyone in the loop</span></div>
          </div>
        </div>
        <p className="login-footnote">MADE FOR THE MOMENTS IN BETWEEN</p>
      </section>

      <section className="login-panel">
        <div className="login-panel-inner">
          <div className="login-icon"><MessageCircle size={22} /></div>
          <p className="eyebrow panel-eyebrow">YOUR SPACE IS READY</p>
          <h2>{isRegistering ? "Create your account." : "Welcome back."}</h2>
          <p className="panel-description">
            {isRegistering ? "Create an account to join the conversation." : "Sign in to pick up where you left off."}
          </p>
          <form onSubmit={handleSubmit} className="login-form">
            {isRegistering && (
              <Input
                id="name"
                label="Name"
                placeholder="e.g. sam"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                maxLength={20}
                required
              />
            )}
            <Input
              id="email"
              label="Email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              autoFocus={!isRegistering}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <Input
              id="password"
              label="Password"
              type="password"
              placeholder={isRegistering ? "At least 8 characters" : "Your password"}
              autoComplete={isRegistering ? "new-password" : "current-password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={8}
              required
            />
            <Button className="login-submit" type="submit" disabled={saving}>
              {saving ? "Please wait…" : isRegistering ? "Create account" : "Sign in"}
              <ArrowRight size={17} />
            </Button>
          </form>
          <p className="login-privacy">
            {isRegistering ? "Your account details are sent securely to the chat server." : "Your account is ready when you are."}
          </p>
          <button
            className="auth-mode-toggle"
            type="button"
            disabled={saving}
            onClick={() => {
              setMode(isRegistering ? "login" : "register");
            }}
          >
            {isRegistering ? "Already have an account? Sign in" : "New to Mini Chat? Create an account"}
          </button>
        </div>
      </section>
    </main>
  );
}
