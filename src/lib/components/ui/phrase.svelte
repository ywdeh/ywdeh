<script>
    import { press } from '$lib/actions/press.js';

    let { parts } = $props();
</script>

{#each parts as part, index (index)}{#if part.href}<a use:press href={part.href} class:ink-faint={part.faint}
            >{part.text}</a
        >{:else if part.image}<span class="relative inline-block" class:ink-faint={part.faint}
            >{part.text}<span class="glyph relative inline-block"
                >{#if part.backdrop}<img src={part.backdrop} alt="" class="backdrop" />{/if}<img
                    src={part.image}
                    alt=""
                    class="relative block h-(--glyph-height)"
                /></span
            ></span
        >{:else if part.faint}<span class="ink-faint">{part.text}</span>{:else}{part.text}{/if}{/each}

<style>
    .glyph {
        --glyph-height: 0.6em;
        --backdrop-scale: 1.468;
    }

    .backdrop {
        position: absolute;
        bottom: 0;
        left: 50%;
        max-width: none;
        height: calc(var(--glyph-height) * var(--backdrop-scale));
        translate: -50% 0;
        pointer-events: none;
    }
</style>
