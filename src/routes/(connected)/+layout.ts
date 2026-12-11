import { redirect } from "@sveltejs/kit";
import { resolve } from "$app/paths";
import type { LayoutLoadEvent } from "./$types";

export async function load({ parent }: LayoutLoadEvent) {
  const parentData = await parent();

  if (parentData.relayConnection === null) {
    redirect(
      307,
      resolve(parentData.relayConnections.length === 0 ? "/connections/new" : "/connections"),
    );
  }

  return {
    relayConnection: parentData.relayConnection,
  };
}
