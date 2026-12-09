const ACCESS_TOKEN_KEY = "mini-chat-access-token";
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

export function getAccessToken() {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage.getItem(ACCESS_TOKEN_KEY) || null;
  } catch {
    return null;
  }
}

export function saveAccessToken(token) {
  if (typeof window === "undefined") return false;
  try {
    window.sessionStorage.setItem(ACCESS_TOKEN_KEY, token);
    return true;
  } catch {
    return false;
  }
}

export function clearAccessToken() {
  if (typeof window === "undefined") return false;
  try {
    window.sessionStorage.removeItem(ACCESS_TOKEN_KEY);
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
