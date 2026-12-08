const clients = new Map();

const getClient = (userId) => clients.get(userId);
const setClient = (userId, socket) => clients.set(userId, socket);
const removeClient = (userId, socket) => {
  if (clients.get(userId) !== socket) return false;
  clients.delete(userId);
  return true;
};
const getClients = () => clients;

module.exports = { clients, getClient, setClient, removeClient, getClients };
