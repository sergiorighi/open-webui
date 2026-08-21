<script lang="ts">
	import { browser } from '$app/environment';
	import { page } from '$app/stores';
	import PluginPageHost from '$lib/components/plugins/PluginPageHost.svelte';
	import { showSidebar } from '$lib/stores';

	$: pluginId = $page.params.plugin ?? '';
	$: pageId = $page.params.page ?? '';
	$: token = browser ? (localStorage.token ?? '') : '';
</script>

<div
	class="plugin-page-route flex-1 min-w-0 h-full min-h-0 overflow-hidden"
	class:sidebar-open={$showSidebar}
>
	<PluginPageHost {pluginId} {pageId} {token} />
</div>

<style>
	@media (min-width: 768px) {
		.plugin-page-route.sidebar-open {
			margin-left: var(--sidebar-width);
		}
	}
</style>
