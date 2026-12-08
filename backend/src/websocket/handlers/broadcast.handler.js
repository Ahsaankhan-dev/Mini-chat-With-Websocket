import { createOutgoingMessage } from "../../services/message.service.js";
import { deliverMessage } from "../delivery.js";
import { sendError } from "./auth.handler.js";

export const handleBroadcast = async (socket, payload) => {
  const result = await createOutgoingMessage(socket, "broadcast", payload);
  if (result.error) {
    sendError(socket, result.error);
    return;
  }
  deliverMessage(result.message);
};
