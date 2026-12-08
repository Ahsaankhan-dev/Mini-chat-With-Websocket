const MOCK_USERS = ["maya", "leo", "noah", "ava"];
const OPEN = 1;
const CLOSED = 3;

const listeners = new Set();
const seededRooms = new Set();

function emit(socket, data) {
  if (socket.readyState !== OPEN || !socket.onmessage) return;
  socket.onmessage({ data: JSON.stringify(data) });
}

function onlineUserIds() {
  return [...new Set([...MOCK_USERS, ...[...listeners].map((socket) => socket.userId).filter(Boolean)])];
}

function emitPresence() {
  const payload = { type: "presence", onlineUserIds: onlineUserIds() };
  listeners.forEach((socket) => emit(socket, payload));
}

function emitMessage(payload, predicate = () => true) {
  listeners.forEach((socket) => {
    if (predicate(socket)) emit(socket, { type: "message", ...payload });
  });
}

function seedRoom(socket, room) {
  if (room !== "general" || seededRooms.has(room)) return;
  seededRooms.add(room);
  const now = Date.now();
  const samples = [
    { from: "maya", text: "Morning, everyone. How’s the week taking shape?" },
    { from: "leo", text: "Pretty good — just shared the first round of screens in #design." },
    { from: "noah", text: "Nice. I’ll take a look after stand-up." },
  ];
  samples.forEach((message, index) => {
    window.setTimeout(() => {
      emitMessage({
        scope: "room",
        room,
        ...message,
        timestamp: new Date(now - (samples.length - index) * 60000).toISOString(),
      }, (client) => client.joinedRooms.has(room));
    }, 350 + index * 240);
  });
}

export function createMockSocket() {
  const socket = {
    readyState: 0,
    onopen: null,
    onmessage: null,
    onerror: null,
    onclose: null,
    userId: null,
    joinedRooms: new Set(),
    send(rawData) {
      if (this.readyState !== OPEN) throw new Error("Mock socket is not open.");
      const message = JSON.parse(rawData);
      if (message.type === "auth") {
        this.userId = message.userId;
        emitPresence();
      }
      if (message.type === "join") {
        this.joinedRooms.add(message.room);
        seedRoom(this, message.room);
      }
      if (message.type === "leave") this.joinedRooms.delete(message.room);
      if (message.type === "room") {
        emitMessage({
          scope: "room",
          room: message.room,
          from: this.userId,
          text: message.text,
          timestamp: new Date().toISOString(),
        }, (client) => client.joinedRooms.has(message.room));
      }
      if (message.type === "dm") {
        const payload = {
          scope: "dm",
          from: this.userId,
          to: message.to,
          text: message.text,
          timestamp: new Date().toISOString(),
        };
        emitMessage(payload, (client) => client.userId === this.userId || client.userId === message.to);
        if (MOCK_USERS.includes(message.to)) {
          window.setTimeout(() => emitMessage({
            scope: "dm",
            from: message.to,
            to: this.userId,
            text: ["Got it — thanks for the note.", "I’m on it. I’ll get back to you shortly.", "That makes sense to me." ][Math.floor(Math.random() * 3)],
            timestamp: new Date().toISOString(),
          }, (client) => client.userId === this.userId), 1200);
        }
      }
      if (message.type === "broadcast") {
        emitMessage({
          scope: "broadcast",
          from: this.userId,
          text: message.text,
          timestamp: new Date().toISOString(),
        });
      }
    },
    close() {
      if (this.readyState === CLOSED) return;
      this.readyState = CLOSED;
      listeners.delete(this);
      emitPresence();
      if (this.onclose) this.onclose({ wasClean: true });
    },
  };

  window.setTimeout(() => {
    if (socket.readyState !== 0) return;
    socket.readyState = OPEN;
    listeners.add(socket);
    if (socket.onopen) socket.onopen();
    emitPresence();
  }, 80);

  return socket;
}
