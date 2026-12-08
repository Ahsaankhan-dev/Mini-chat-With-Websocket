import { createOutgoingMessage } from "../../services/message.service.js";
import { deliverMessage } from "../delivery.js";
import { sendError } from "./auth.handler.js";

export const handleUnicast = async (socket, payload) => {
  const result = await createOutgoingMessage(socket, "dm", payload);
  if (result.error) {
    sendError(socket, result.error);
    return;
  }
  deliverMessage(result.message);
};
