const rooms = new Map();
const userRooms = new Map();

export const joinRoom = (userId, room) => {
  if (!rooms.has(room)) rooms.set(room, new Set());
  rooms.get(room).add(userId);
  if (!userRooms.has(userId)) userRooms.set(userId, new Set());
  userRooms.get(userId).add(room);
};

export const leaveRoom = (userId, room) => {
  const members = rooms.get(room);
  if (!members) return;
  members.delete(userId);
  if (members.size === 0) rooms.delete(room);
  const joined = userRooms.get(userId);
  joined?.delete(room);
  if (joined?.size === 0) userRooms.delete(userId);
};

export const leaveAllRooms = (userId) => {
  const joined = userRooms.get(userId);
  if (!joined) return;
  for (const room of joined) {
    const members = rooms.get(room);
    members?.delete(userId);
    if (members?.size === 0) rooms.delete(room);
  }
  userRooms.delete(userId);
};

export const getRoomMembers = (room) => [...(rooms.get(room) || [])];
export const isRoomMember = (userId, room) => rooms.get(room)?.has(userId) || false;
