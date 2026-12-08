"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useRooms } from "../hooks/useRooms";

export default function JoinRoomForm({ onJoined }) {
  const [room, setRoom] = useState("");
  const [error, setError] = useState("");
  const { joinRoom } = useRooms();

  function handleSubmit(event) {
    event.preventDefault();
    const result = joinRoom(room);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setRoom("");
    setError("");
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
          onChange={(event) => {
            setRoom(event.target.value);
            setError("");
          }}
          placeholder="Create or join"
          maxLength={33}
          aria-describedby={error ? "room-error" : undefined}
          aria-invalid={Boolean(error)}
        />
        <button type="submit" aria-label="Join room" disabled={!room.trim()}>
          <Plus size={15} />
        </button>
      </div>
      {error && <p className="inline-error" id="room-error" role="alert">{error}</p>}
    </form>
  );
}
