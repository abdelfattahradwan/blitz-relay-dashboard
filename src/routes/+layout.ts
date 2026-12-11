import { loadRelayConnections, type RelayConnection } from "#/lib/utilities/relay-connection.ts";
import type { LayoutLoadEvent } from "./$types";

export const ssr = false;

export async function load({ depends }: LayoutLoadEvent) {
  depends("relay:connections");

  const { activeConnectionId, connections } = await loadRelayConnections();

  let relayConnection: RelayConnection | null = null;

  for (const connection of connections) {
    if (connection.id === activeConnectionId) {
      relayConnection = connection;

      break;
    }
  }

  return {
    title: "Blitz Relay Dashboard",
    relayConnections: connections,
    relayConnection,
  };
}
