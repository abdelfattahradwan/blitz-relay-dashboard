<script lang="ts">
  import RelayConnectionForm from "#/lib/components/RelayConnectionForm.svelte";
  import type { PageProps } from "./$types";

  let { data }: PageProps = $props();
</script>

<main class="flex flex-1 flex-col overflow-y-auto p-4">
  <RelayConnectionForm relayConnection={data.editedRelayConnection} />
</main>
