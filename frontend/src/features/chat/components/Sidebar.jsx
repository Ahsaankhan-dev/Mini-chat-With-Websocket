"use client";

import { MessageCircle, X } from "lucide-react";
import { useAuth } from "@/features/auth/hooks/useAuth";
import RoomList from "@/features/rooms/components/RoomList";
import JoinRoomForm from "@/features/rooms/components/JoinRoomForm";
import OnlineUserList from "@/features/users/components/OnlineUserList";

export default function Sidebar({ open, onClose }) {
  const { username } = useAuth();

  return (
    <>
      {open && <button className="sidebar-scrim" onClick={onClose} aria-label="Close navigation" />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`} aria-label="Chat navigation">
        <div className="sidebar-brand">
          <a className="brand-lockup" href="/chat">
            <span className="brand-mark"><MessageCircle size={18} strokeWidth={2.2} /></span>
            <span>mini<span className="brand-dot">.</span>chat</span>
          </a>
          <button className="icon-button sidebar-close" onClick={onClose} aria-label="Close navigation">
            <X size={19} />
          </button>
        </div>
        <div className="sidebar-scroll">
          <section className="sidebar-section">
            <div className="section-heading">
              <h2>YOUR ROOMS</h2>
              <span className="section-count">{/* room count is visible in the list */}</span>
            </div>
            <RoomList onNavigate={onClose} />
            <JoinRoomForm onJoined={onClose} />
          </section>
          <section className="sidebar-section people-section">
            <div className="section-heading">
              <h2>PEOPLE</h2>
              <span className="online-indicator"><i /> ONLINE</span>
            </div>
            <OnlineUserList currentUser={username} onNavigate={onClose} />
          </section>
        </div>
        <div className="sidebar-bottom">
          <span className="sidebar-bottom-mark" />
          <span>Your team, in sync.</span>
        </div>
      </aside>
    </>
  );
}
