"use client";

import { useState } from "react";
import { ArrowRight, MessageCircle, Radio, Users } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function LoginForm() {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const value = username.trim();
    if (!value) {
      setError("Enter a username to continue.");
      return;
    }
    if (value.length > 24) {
      setError("Keep your username under 25 characters.");
      return;
    }
    setSaving(true);
    if (login(value)) {
      window.location.assign("/chat");
      return;
    }
    setError("Your browser couldn't save this session. Check local storage settings.");
    setSaving(false);
  }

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
          <h2>Come on in.</h2>
          <p className="panel-description">Choose a name your team will recognize.</p>
          <form onSubmit={handleSubmit} className="login-form" noValidate>
            <Input
              id="username"
              label="Your username"
              placeholder="e.g. sam"
              autoComplete="username"
              autoFocus
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
                setError("");
              }}
              error={error}
              maxLength={24}
            />
            <Button className="login-submit" type="submit" disabled={saving}>
              {saving ? "Opening your space…" : "Continue"}
              <ArrowRight size={17} />
            </Button>
          </form>
          <p className="login-privacy">No password needed. Your username stays on this device.</p>
        </div>
      </section>
    </main>
  );
}
