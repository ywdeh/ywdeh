<script>
    import { press } from '$lib/actions/press.js';
    import { section_scroll } from '$lib/actions/section_scroll.js';
    import { labels } from '$lib/content/labels.js';
    import { site } from '$lib/content/site.js';
</script>

{#snippet jump(id, label)}
    <a use:press use:section_scroll={id} href="#{id}" class="link-quiet tap-target whitespace-nowrap">
        {label}
    </a>
{/snippet}

<nav aria-label={labels.work_sections} class="flex flex-wrap items-center gap-x-copy gap-y-inline text-ui">
    {#each site.sections as { id, label } (id)}
        {@render jump(id, label)}
    {/each}
    {@render jump(site.contact.id, site.contact.label)}
</nav>
