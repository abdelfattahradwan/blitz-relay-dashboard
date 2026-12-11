import type { PageLoadEvent } from "./$types";

export async function load({ parent }: PageLoadEvent) {
  const parentData = await parent();

  return {
    title: "Create room · Blitz Relay Dashboard",
    relayConnection: parentData.relayConnection!,
  };
}
