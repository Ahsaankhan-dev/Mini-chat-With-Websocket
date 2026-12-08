"use client";

import { useChat } from "@/features/chat/hooks/useChat";
import UserItem from "./UserItem";

export default function OnlineUserList({ currentUser, onNavigate }) {
  const { onlineUserIds, activeChat, unread, openDirectMessage } = useChat();
  const users = onlineUserIds.filter((user) => user !== currentUser);

  if (!users.length) {
    return <p className="sidebar-empty">No one else is online yet.</p>;
  }

  return (
    <div className="nav-list" aria-label="Online users">
      {users.map((user) => (
        <UserItem
          key={user}
          user={user}
          active={activeChat.id === `dm:${user}`}
          unread={unread[`dm:${user}`] || 0}
          onClick={() => {
            openDirectMessage(user);
            onNavigate?.();
          }}
        />
      ))}
    </div>
  );
}
