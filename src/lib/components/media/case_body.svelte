<script>
    import { press } from '$lib/actions/press.js';
    import { inline_parts } from '$lib/content/inline.js';
    import Artwork from '$lib/components/media/artwork.svelte';
    import ImageSlider from '$lib/components/media/image_slider.svelte';
    import Showcase from '$lib/components/media/showcase.svelte';

    let { blocks } = $props();
</script>

{#snippet inline(part)}{#if part.href}<a use:press href={part.href} target="_blank" rel="noopener noreferrer"
            >{part.text}</a
        >{:else if part.strong}<strong class="font-semibold">{part.text}</strong
        >{:else}{part.text}{/if}{/snippet}

{#snippet rich(text)}{#each inline_parts(text) as part, piece (piece)}{@render inline(part)}{/each}{/snippet}

{#each blocks as block, index (index)}
    {#if block.image}
        <Artwork src={block.image} alt={block.alt} />
    {:else if block.slider}
        <ImageSlider pictures={block.slider} />
    {:else if block.showcase}
        <Showcase {...block.showcase} />
    {:else if block.facts}
        <dl class="facts grid w-full max-w-3xl gap-x-gutter gap-y-copy self-center text-ui">
            {#each block.facts as fact (fact.label)}
                <div class="flex flex-col">
                    <dt class="ink-muted">{fact.label}</dt>
                    <dd class="ink-soft">{@render rich(fact.value)}</dd>
                </div>
            {/each}
        </dl>
    {:else}
        <article class="flex w-full max-w-3xl flex-col gap-copy self-center">
            {#if block.heading}<h2 class="text-heading">{block.heading}</h2>{/if}
            {#each block.text ?? [] as paragraph, line (line)}
                <p class="ink-soft">{@render rich(paragraph)}</p>
            {/each}
            {#if block.list}
                <ol class="points flex flex-col gap-copy">
                    {#each block.list as point, line (line)}
                        <li class="ink-soft">{@render rich(point)}</li>
                    {/each}
                </ol>
            {/if}
        </article>
    {/if}
{/each}

<style>
    .facts {
        grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
    }

    .points {
        counter-reset: point;
    }

    .points li {
        position: relative;
        padding-left: 2.25rem;
        counter-increment: point;
    }

    .points li::before {
        content: counter(point, decimal-leading-zero);
        position: absolute;
        left: 0;
        font-variant-numeric: tabular-nums;
        opacity: var(--tone-muted);
    }
</style>
