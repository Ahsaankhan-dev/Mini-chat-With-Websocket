"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "react-toastify";
import { useRooms } from "../hooks/useRooms";

export default function JoinRoomForm({ onJoined }) {
  const [room, setRoom] = useState("");
  const { joinRoom } = useRooms();

  function handleSubmit(event) {
    event.preventDefault();
    const result = joinRoom(room);
    if (!result.ok) {
      toast.error(result.error);
      return;
    }
    setRoom("");
    onJoined?.();
  }

  return (
    <form className="join-room-form" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="room-name">Create or join a room</label>
      <div className="join-room-control">
        <Plus size={15} aria-hidden="true" />
        <input
          id="room-name"
          value={room}
          onChange={(event) => setRoom(event.target.value)}
          placeholder="Create or join"
          maxLength={31}
        />
        <button type="submit" aria-label="Join room" disabled={!room.trim()}>
          <Plus size={15} />
        </button>
      </div>
    </form>
  );
}
