"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const SOCKET_URL = "wss://my.pipze.com/ws/pricing";
const FLUSH_MS = 600;
const RECONNECT_MS = 3000;
const MAX_RECONNECTS = 10;

export type QuoteCategory = "currency" | "metals" | "indices" | "shares" | "energies";
export type ConnectionStatus = "connecting" | "connected" | "disconnected";

export type Quote = {
  symbol: string;
  name: string;
  bid: number;
  ask: number;
  spread: number;
  digits: number;
  category: QuoteCategory;
  direction: "up" | "down" | null;
  tick: number;
};

type MarketState = { quotes: Quote[]; status: ConnectionStatus };

const MarketDataContext = createContext<MarketState>({ quotes: [], status: "connecting" });

// Same mapping the current pipze.com market-data script uses for the server's category field.
function toCategory(category: string): QuoteCategory {
  if (category === "Metals") return "metals";
  if (category === "Indices Spot" || category === "Indices Futures") return "indices";
  if (category === "Shares") return "shares";
  if (category === "Energies Spot" || category === "Energies Futures" || category === "Energies") return "energies";
  return "currency";
}

function displayName(symbol: string) {
  const clean = symbol.replace(".c", "").replace(".FUTURE", "");
  return clean.includes(".") ? clean.split(".")[0] : clean;
}

export function MarketDataProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<MarketState>({ quotes: [], status: "connecting" });

  useEffect(() => {
    const latest = new Map<string, Quote>();
    let dirty = false;
    let socket: WebSocket | null = null;
    let reconnects = 0;
    let reconnectTimer: ReturnType<typeof setTimeout> | undefined;
    let closedByUs = false;

    const handleRows = (rows: unknown[]) => {
      for (const row of rows) {
        if (!Array.isArray(row) || row.length < 8) continue;
        const symbol = String(row[0]);
        const category = String(row[7]);
        if (category === "Delta Symbols" || symbol.includes(".FUTURE")) continue;
        const bid = parseFloat(row[1]);
        const ask = parseFloat(row[2]);
        if (!Number.isFinite(bid) || !Number.isFinite(ask)) continue;

        const previous = latest.get(symbol);
        let direction: Quote["direction"] = previous?.direction ?? null;
        let tick = previous?.tick ?? 0;
        if (previous && bid !== previous.bid) {
          direction = bid > previous.bid ? "up" : "down";
          tick += 1;
        }
        latest.set(symbol, {
          symbol,
          name: displayName(symbol),
          bid,
          ask,
          spread: parseInt(row[3], 10),
          digits: parseInt(row[4], 10),
          category: toCategory(category),
          direction,
          tick,
        });
        dirty = true;
      }
    };

    const connect = () => {
      setState((s) => ({ ...s, status: "connecting" }));
      socket = new WebSocket(SOCKET_URL);
      socket.onopen = () => {
        reconnects = 0;
        setState((s) => ({ ...s, status: "connected" }));
        socket?.send(JSON.stringify({ type: "join_market", group: "Raw\\API" }));
      };
      socket.onmessage = (event) => {
        try {
          const data: unknown = JSON.parse(event.data as string);
          if (Array.isArray(data)) handleRows(data);
        } catch {
          // Non-JSON keepalive frames are expected and carry no prices.
        }
      };
      socket.onclose = () => {
        setState((s) => ({ ...s, status: "disconnected" }));
        if (closedByUs || reconnects >= MAX_RECONNECTS) return;
        reconnects += 1;
        reconnectTimer = setTimeout(connect, RECONNECT_MS);
      };
    };

    connect();
    const flush = setInterval(() => {
      if (!dirty) return;
      dirty = false;
      setState((s) => ({ ...s, quotes: [...latest.values()] }));
    }, FLUSH_MS);

    return () => {
      closedByUs = true;
      clearInterval(flush);
      clearTimeout(reconnectTimer);
      socket?.close();
    };
  }, []);

  return <MarketDataContext.Provider value={state}>{children}</MarketDataContext.Provider>;
}

export function useMarketData() {
  return useContext(MarketDataContext);
}
