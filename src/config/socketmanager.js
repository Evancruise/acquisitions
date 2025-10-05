// src/config/socketManager.js
import { WebSocketServer } from "ws";
import logger from "./logger.js";

// 使用 Map 儲存 <token, ws> 對應關係
export const activeSockets = new Map();

export function initWebSocket(server) {
  const wss = new WebSocketServer({ server });

  wss.on("connection", (ws) => {
    ws.on("message", (message) => {
      try {
        const data = JSON.parse(message.toString());
        if (data.type === "register") {
          activeSockets.set(data.qr_token, ws);
          logger.info(`🔗 WebSocket registered for token: ${data.qr_token}`);
        }
      } catch (err) {
        logger.error("⚠️ WebSocket parse error:", err);
      }
    });

    ws.on("close", () => {
      for (const [token, socket] of activeSockets.entries()) {
        if (socket === ws) activeSockets.delete(token);
      }
    });
  });

  logger.info("✅ WebSocket server initialized");
  return wss;
}
