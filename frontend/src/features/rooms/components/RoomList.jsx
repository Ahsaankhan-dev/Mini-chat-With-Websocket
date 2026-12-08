"use client";

import { useChat } from "@/features/chat/hooks/useChat";
import { useRooms } from "../hooks/useRooms";
import RoomItem from "./RoomItem";

export default function RoomList({ onNavigate }) {
  const { rooms } = useRooms();
  const { activeChat, unread, openChat } = useChat();

  return (
    <nav className="nav-list" aria-label="Rooms">
      {rooms.map((room) => (
        <RoomItem
          key={room}
          room={room}
          active={activeChat.id === `room:${room}`}
          unread={unread[`room:${room}`] || 0}
          onClick={() => {
            openChat({ id: `room:${room}`, type: "room", name: room });
            onNavigate?.();
          }}
        />
      ))}
    </nav>
  );
}
