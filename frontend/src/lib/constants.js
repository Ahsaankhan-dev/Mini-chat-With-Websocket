export const MESSAGE_TYPES = {
  AUTH: "auth",
  JOIN: "join",
  LEAVE: "leave",
  ROOM: "room",
  DM: "dm",
  BROADCAST: "broadcast",
  PRESENCE: "presence",
  MESSAGE: "message",
  ERROR: "error",
};

export const CONNECTION_STATUS = {
  CONNECTING: "connecting",
  CONNECTED: "connected",
  DISCONNECTED: "disconnected",
  UNAVAILABLE: "unavailable",
};

export const DEFAULT_ROOMS = ["general", "design", "random"];

export function getWebSocketUrl() {
  const url = new URL(process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000");
  if (url.protocol === "http:") url.protocol = "ws:";
  if (url.protocol === "https:") url.protocol = "wss:";
  return url.toString().replace(/\/$/, "");
}
