
import { useEffect, useRef, useCallback } from 'react';
import WebSocketClient from '@/services/websocket/websocketClient';

export const useWebSocket = (url, options = {}) => {
  const wsRef = useRef(null);

  useEffect(() => {
    const ws = new WebSocketClient(url);
    wsRef.current = ws;
    ws.connect();

    if (options.onMessage) ws.on('message', options.onMessage);
    if (options.onConnected) ws.on('connected', options.onConnected);
    if (options.onDisconnected) ws.on('disconnected', options.onDisconnected);
    if (options.onError) ws.on('error', options.onError);

    return () => {
      ws.disconnect();
    };
  }, [url]);

  const sendMessage = useCallback((type, payload) => {
    if (wsRef.current) {
      wsRef.current.send(type, payload);
    }
  }, []);

  return { sendMessage };
};