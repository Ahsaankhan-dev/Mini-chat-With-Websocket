"use client";

import { useState } from "react";
import { ChevronDown, LogOut, Menu, Radio, UserRound } from "lucide-react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useChat } from "../hooks/useChat";
import { CONNECTION_STATUS } from "@/lib/constants";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";

const STATUS_LABELS = {
  [CONNECTION_STATUS.CONNECTING]: "Connecting",
  [CONNECTION_STATUS.CONNECTED]: "Connected",
  [CONNECTION_STATUS.DISCONNECTED]: "Disconnected",
  [CONNECTION_STATUS.UNAVAILABLE]: "Unavailable",
};

export default function ChatHeader({ onMenuClick, onBroadcastClick }) {
  const { username, logout } = useAuth();
  const { activeChat, status } = useChat();
  const [menuOpen, setMenuOpen] = useState(false);
  const isRoom = activeChat.type === "room";

  async function handleLogout() {
    await logout();
    window.location.assign("/");
  }

  return (
    <header className="chat-header">
      <button className="icon-button mobile-menu" onClick={onMenuClick} aria-label="Open navigation">
        <Menu size={20} />
      </button>
      <div className="chat-heading">
        <span className={`heading-symbol ${isRoom ? "" : "heading-symbol-dm"}`}>
          {isRoom ? "#" : <UserRound size={15} />}
        </span>
        <div className="heading-copy">
          <h1>{activeChat.name}</h1>
          <p>{isRoom ? "A room for the conversation" : "Direct message"}</p>
        </div>
      </div>
      <div className="header-actions">
        <Badge className={`status-badge status-${status}`}>
          <span className="status-dot" />
          {STATUS_LABELS[status] || "Connecting"}
        </Badge>
        <span className="header-divider" />
        <button className="announcement-button" type="button" onClick={onBroadcastClick}>
          <Radio size={16} />
          <span>Announcement</span>
        </button>
        <div className="user-menu-wrap">
          <button
            className="user-menu-trigger"
            type="button"
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Avatar name={username || "?"} size="sm" />
            <span className="menu-username">{username}</span>
            <ChevronDown size={14} />
          </button>
          {menuOpen && (
            <>
              <button className="menu-dismiss" onClick={() => setMenuOpen(false)} aria-label="Close user menu" />
              <div className="user-menu" role="menu">
                <div className="menu-user-summary">
                  <Avatar name={username || "?"} size="sm" />
                  <div><strong>{username}</strong><span>Personal account</span></div>
                </div>
                <button role="menuitem" className="logout-action" onClick={handleLogout}>
                  <LogOut size={15} /> Log out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
