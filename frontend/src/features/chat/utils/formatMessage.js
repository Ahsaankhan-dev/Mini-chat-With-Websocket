export function formatMessage(payload) {
  return {
    id: `${payload.timestamp || Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    scope: payload.scope,
    from: payload.from,
    room: payload.room || null,
    to: payload.to || null,
    text: payload.text,
    timestamp: payload.timestamp || new Date().toISOString(),
  };
}

export function getMessageChatId(message, currentUser) {
  if (message.scope === "room") return `room:${message.room}`;
  if (message.scope === "dm") {
    const partner = message.from === currentUser ? message.to : message.from;
    return `dm:${partner}`;
  }
  return "broadcast";
}
