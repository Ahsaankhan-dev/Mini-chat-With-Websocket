const USER_KEY = "mini-chat-user";
const ROOMS_KEY = "mini-chat-rooms";

function read(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function getStoredUser() {
  if (typeof window === "undefined") return null;
  const user = read(USER_KEY, null);
  return typeof user === "string" && user.trim() ? user : null;
}

export function saveStoredUser(user) {
  return write(USER_KEY, user);
}

export function clearStoredUser() {
  try {
    window.localStorage.removeItem(USER_KEY);
    return true;
  } catch {
    return false;
  }
}

export function getStoredRooms(fallback) {
  if (typeof window === "undefined") return fallback;
  const rooms = read(ROOMS_KEY, fallback);
  return Array.isArray(rooms) && rooms.every((room) => typeof room === "string")
    ? [...new Set(rooms)]
    : fallback;
}

export function saveStoredRooms(rooms) {
  return write(ROOMS_KEY, rooms);
}
