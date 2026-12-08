"use client";

import { useChat } from "@/features/chat/hooks/useChat";

export function useRooms() {
  const { rooms, joinRoom } = useChat();
  return { rooms, joinRoom };
}
