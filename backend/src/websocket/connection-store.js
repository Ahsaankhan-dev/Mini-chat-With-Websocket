export const clients = new Map();

export const getClient = (userId) => clients.get(userId);
export const setClient = (userId, socket) => clients.set(userId, socket);
export const removeClient = (userId, socket) => {
  if (clients.get(userId) !== socket) return false;
  clients.delete(userId);
  return true;
};
export const getClients = () => clients;
