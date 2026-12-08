"use client";

import { MessageCircle } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";

export default function UserItem({ user, active, unread = 0, onClick }) {
  return (
    <button
      className={`user-item ${active ? "user-item-active" : ""}`}
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
    >
      <Avatar name={user} size="sm" online />
      <span className="user-item-name">{user}</span>
      {unread > 0 ? <Badge className="unread-badge">{unread}</Badge> : <MessageCircle size={14} className="user-message-icon" />}
    </button>
  );
}
