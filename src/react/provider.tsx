import { createContext, useContext, type ReactNode } from "react";
import type { TMDBClient } from "../client.js";

const TMDBContext = createContext<TMDBClient | null>(null);

export interface TMDBProviderProps {
  client: TMDBClient;
  children: ReactNode;
}

export function TMDBProvider({ client, children }: TMDBProviderProps) {
  return (
    <TMDBContext.Provider value={client}>{children}</TMDBContext.Provider>
  );
}

export function useTMDB(): TMDBClient {
  const client = useContext(TMDBContext);
  if (!client) {
    throw new Error("useTMDB must be used within a TMDBProvider");
  }
  return client;
}
