"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CONNECTION_STATUS, getWebSocketUrl, MESSAGE_TYPES } from "@/lib/constants";
import { createMockSocket } from "@/lib/mockSocket";

const MAX_RECONNECTS = 5;

export function useWebSocket(userId) {
  const socketRef = useRef(null);
  const userIdRef = useRef(userId);
  const [status, setStatus] = useState(CONNECTION_STATUS.CONNECTING);
  const [onlineUserIds, setOnlineUserIds] = useState([]);
  const [lastMessage, setLastMessage] = useState(null);

  userIdRef.current = userId;

  const send = useCallback((data) => {
    const socket = socketRef.current;
    if (!socket || socket.readyState !== 1) return false;
    try {
      socket.send(JSON.stringify(data));
      return true;
    } catch (error) {
      console.error("Unable to send chat message:", error);
      return false;
    }
  }, []);

  useEffect(() => {
    let active = true;
    let reconnectCount = 0;
    let reconnectTimer;
    let currentSocket;
    const mockEnabled = process.env.NEXT_PUBLIC_USE_MOCK === "true";

    function connect() {
      if (!active) return;
      setStatus(reconnectCount === 0 ? CONNECTION_STATUS.CONNECTING : CONNECTION_STATUS.DISCONNECTED);

      try {
        currentSocket = mockEnabled
          ? createMockSocket()
          : new WebSocket(getWebSocketUrl());
        socketRef.current = currentSocket;
      } catch {
        scheduleReconnect();
        return;
      }

      currentSocket.onopen = () => {
        if (!active) return;
        reconnectCount = 0;
        setStatus(CONNECTION_STATUS.CONNECTED);
        currentSocket.send(JSON.stringify({ type: MESSAGE_TYPES.AUTH, userId: userIdRef.current }));
      };

      currentSocket.onmessage = (event) => {
        if (!active) return;
        try {
          const parsed = JSON.parse(event.data);
          if (parsed.type === MESSAGE_TYPES.PRESENCE && Array.isArray(parsed.onlineUserIds)) {
            setOnlineUserIds(parsed.onlineUserIds.filter((id) => typeof id === "string"));
          } else {
            setLastMessage(parsed);
          }
        } catch (error) {
          console.error("Received an invalid WebSocket message:", error);
        }
      };

      currentSocket.onerror = () => {
        if (active && currentSocket.readyState !== 1) {
          setStatus(CONNECTION_STATUS.DISCONNECTED);
        }
      };

      currentSocket.onclose = () => {
        if (!active) return;
        socketRef.current = null;
        setStatus(CONNECTION_STATUS.DISCONNECTED);
        scheduleReconnect();
      };
    }

    function scheduleReconnect() {
      if (!active) return;
      if (reconnectCount >= MAX_RECONNECTS) {
        setStatus(CONNECTION_STATUS.UNAVAILABLE);
        return;
      }
      const delay = Math.min(1000 * (2 ** reconnectCount), 16000);
      reconnectCount += 1;
      reconnectTimer = window.setTimeout(connect, delay);
    }

    connect();
    return () => {
      active = false;
      window.clearTimeout(reconnectTimer);
      if (currentSocket) {
        currentSocket.onopen = null;
        currentSocket.onmessage = null;
        currentSocket.onerror = null;
        currentSocket.onclose = null;
        currentSocket.close();
      }
      socketRef.current = null;
    };
  }, []);

  return { status, onlineUserIds, lastMessage, send };
}
