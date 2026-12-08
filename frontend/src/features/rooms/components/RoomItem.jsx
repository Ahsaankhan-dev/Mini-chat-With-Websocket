"use client";

import { Hash } from "lucide-react";
import Badge from "@/components/ui/Badge";

export default function RoomItem({ room, active, unread = 0, onClick }) {
  return (
    <button
      type="button"
      className={`nav-item ${active ? "nav-item-active" : ""}`}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
    >
      <Hash size={16} className="nav-item-icon" />
      <span className="nav-item-label">{room}</span>
      {unread > 0 && <Badge className="unread-badge">{unread}</Badge>}
    </button>
  );
}
