"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { toast } from "react-toastify";
import { DEFAULT_ROOMS, MESSAGE_TYPES } from "@/lib/constants";
import { getStoredRooms, saveStoredRooms } from "@/lib/storage";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { useWebSocket } from "@/hooks/useWebSocket";
import { formatMessage, getMessageChatId } from "../utils/formatMessage";

export const ChatContext = createContext(null);

export function ChatProvider({ children }) {
  const { username } = useAuth();
  const [rooms, setRooms] = useState(DEFAULT_ROOMS);
  const [roomsLoaded, setRoomsLoaded] = useState(false);
  const [activeChat, setActiveChat] = useState({
    id: "room:general",
    type: "room",
    name: "general",
  });
  const [messages, setMessages] = useState({});
  const [unread, setUnread] = useState({});
  const [serverError, setServerError] = useState("");
  const { status, onlineUserIds, lastMessage, send } = useWebSocket(username);
  const activeChatRef = useRef(activeChat);
  const joinedRooms = useRef(new Set());

  useEffect(() => {
    if (status === "connected") {
      toast.info("Connected to the chat server.");
    } else if (status === "unavailable") {
      toast.error("Unable to reach the chat server. Check your connection.");
    }
  }, [status]);

  useEffect(() => {
    const storedRooms = getStoredRooms(DEFAULT_ROOMS);
    setRooms(storedRooms.length ? storedRooms : DEFAULT_ROOMS);
    setRoomsLoaded(true);
  }, []);

  useEffect(() => {
    activeChatRef.current = activeChat;
    setUnread((current) => ({ ...current, [activeChat.id]: 0 }));
  }, [activeChat]);

  useEffect(() => {
    if (status !== "connected") {
      joinedRooms.current.clear();
      return;
    }
    if (!roomsLoaded) return;
    rooms.forEach((room) => {
      if (!joinedRooms.current.has(room)) {
        if (send({ type: MESSAGE_TYPES.JOIN, room })) joinedRooms.current.add(room);
      }
    });
  }, [rooms, roomsLoaded, send, status]);

  useEffect(() => {
    if (!lastMessage) return;
    if (lastMessage.type === MESSAGE_TYPES.ERROR) {
      const message = lastMessage.message || "The server reported an error.";
      setServerError(message);
      toast.error(message);
      return;
    }
    setServerError("");
    if (lastMessage.type !== MESSAGE_TYPES.MESSAGE) return;

    const message = formatMessage(lastMessage);
    const chatId = getMessageChatId(message, username);
    setMessages((current) => ({
      ...current,
      [chatId]: [...(current[chatId] || []), message],
    }));
    if (chatId !== activeChatRef.current.id) {
      setUnread((current) => ({ ...current, [chatId]: (current[chatId] || 0) + 1 }));
    }
  }, [lastMessage, username]);

  const openChat = useCallback((chat) => {
    const previous = activeChatRef.current;
    if (previous.type === "room" && previous.name !== chat.name) {
      send({ type: MESSAGE_TYPES.LEAVE, room: previous.name });
      joinedRooms.current.delete(previous.name);
    }
    if (chat.type === "room" && !joinedRooms.current.has(chat.name)) {
      if (send({ type: MESSAGE_TYPES.JOIN, room: chat.name })) {
        joinedRooms.current.add(chat.name);
      }
    }
    setActiveChat(chat);
  }, [send]);

  const joinRoom = useCallback((value) => {
    const name = value.trim().replace(/^#/, "").toLowerCase();
    if (!name || name.length > 30 || !/^[a-z0-9_-]+$/.test(name)) {
      return { ok: false, error: "Use 1–30 letters, numbers, dashes, or underscores." };
    }
    setRooms((current) => {
      const next = current.includes(name) ? current : [...current, name];
      saveStoredRooms(next);
      return next;
    });
    openChat({ id: `room:${name}`, type: "room", name });
    toast.info(`Joined #${name}.`);
    return { ok: true };
  }, [openChat]);

  const openDirectMessage = useCallback((userId) => {
    openChat({ id: `dm:${userId}`, type: "dm", name: userId });
  }, [openChat]);

  const sendMessage = useCallback((rawText) => {
    const text = rawText.trim();
    if (!text) return false;
    if (activeChatRef.current.type === "room") {
      return send({ type: MESSAGE_TYPES.ROOM, room: activeChatRef.current.name, text });
    }
    return send({ type: MESSAGE_TYPES.DM, to: activeChatRef.current.name, text });
  }, [send]);

  const sendBroadcast = useCallback((rawText) => {
    const text = rawText.trim();
    return text ? send({ type: MESSAGE_TYPES.BROADCAST, text }) : false;
  }, [send]);

  const currentMessages = useMemo(() => {
    const scoped = messages[activeChat.id] || [];
    const broadcasts = messages.broadcast || [];
    return [...scoped, ...broadcasts].sort(
      (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
    );
  }, [activeChat.id, messages]);

  const value = useMemo(() => ({
    status,
    onlineUserIds: onlineUserIds.filter((id) => id !== username),
    lastMessage,
    serverError,
    rooms,
    activeChat,
    messages: currentMessages,
    unread,
    openChat,
    joinRoom,
    openDirectMessage,
    sendMessage,
    sendBroadcast,
  }), [
    status, onlineUserIds, username, lastMessage, serverError, rooms, activeChat,
    currentMessages, unread, openChat, joinRoom, openDirectMessage, sendMessage, sendBroadcast,
  ]);

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}
