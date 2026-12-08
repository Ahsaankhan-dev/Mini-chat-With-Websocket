import { getClient, getClients } from "./connection-store.js";
import { getRoomMembers } from "../services/room.service.js";

const sendToSocket = (socket, message) => {
  if (socket?.readyState === 1) socket.send(JSON.stringify(message));
};

export const deliverMessage = (message) => {
  if (message.type === "replace-user") {
    const socket = getClient(message.userId);
    if (socket) socket.close(4001, "Replaced by a newer connection");
    return;
  }
  if (message.type === "presence") {
    for (const socket of getClients().values()) sendToSocket(socket, message);
    return;
  }
  if (message.scope === "room") {
    for (const userId of getRoomMembers(message.room)) {
      sendToSocket(getClient(userId), message);
    }
    return;
  }
  if (message.scope === "dm") {
    sendToSocket(getClient(message.from), message);
    if (message.to !== message.from) sendToSocket(getClient(message.to), message);
    return;
  }
  for (const socket of getClients().values()) sendToSocket(socket, message);
};
