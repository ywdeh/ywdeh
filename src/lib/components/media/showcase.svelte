<script>
    import { press } from '$lib/actions/press.js';
    import { labels } from '$lib/content/labels.js';
    import { image_info } from '$lib/media/images.js';
    import { queued } from '$lib/media/load_queue.js';
    import { reduced_motion, token_ms } from '$lib/motion/timing.js';

    let { src, alt = '', spots } = $props();

    const FILL = 0.84;
    const MAX_ZOOM = 3.4;
    const SEEN = 0.45;

    let frame;
    let active = $state(-1);
    let seen = $state(false);
    let held = $state(false);
    let chosen = $state(false);
    let cycle = $state(0);

    const info = $derived(image_info(src));
    const playing = $derived(seen && !held && !chosen);
    const note = $derived(active < 0 ? labels.showcase_overview_note : spots[active].note);

    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

    function view(index) {
        if (index < 0) return { scale: 1, x: 0, y: 0 };
        const { x, y, w, h } = spots[index];
        const scale = clamp(Math.min(FILL / w, FILL / h), 1, MAX_ZOOM);
        return {
            scale,
            x: clamp(0.5 - (x + w / 2) * scale, 1 - scale, 0),
            y: clamp(0.5 - (y + h / 2) * scale, 1 - scale, 0),
        };
    }

    const camera = $derived(view(active));

    function go(index) {
        active = index;
        cycle++;
    }

    const advance = () => go(active + 1 >= spots.length ? -1 : active + 1);

    function pick(index) {
        chosen = true;
        go(index);
    }

    $effect(() => {
        const observer = new IntersectionObserver(([entry]) => (seen = entry.isIntersecting), { threshold: SEEN });
        observer.observe(frame);
        return () => observer.disconnect();
    });

    $effect(() => {
        cycle;
        if (!playing || reduced_motion()) return;
        const timer = setTimeout(advance, token_ms(active < 0 ? '--duration-showcase-rest' : '--duration-showcase', frame));
        return () => clearTimeout(timer);
    });
</script>

<figure
    class="showcase flex flex-col gap-copy"
    class:playing
    onpointerenter={(event) => event.pointerType === 'mouse' && (held = true)}
    onpointerleave={(event) => {
        if (event.pointerType !== 'mouse') return;
        held = false;
        chosen = false;
    }}
>
    <button
        bind:this={frame}
        type="button"
        use:press
        onclick={() => {
            chosen = true;
            advance();
        }}
        aria-label={labels.showcase_next}
        class="frame relative block w-full overflow-hidden rounded-card bg-placeholder"
        style:aspect-ratio={info ? `${info.width} / ${info.height}` : undefined}
    >
        <span
            class="layer absolute inset-0 block"
            style:--zoom={camera.scale}
            style:transform="translate({camera.x * 100}%, {camera.y * 100}%) scale({camera.scale})"
        >
            <img
                use:queued={src}
                data-src={src}
                {alt}
                width={info?.width}
                height={info?.height}
                decoding="async"
                draggable="false"
                class="block size-full object-cover"
            />
            {#each spots as spot, index (index)}
                <span
                    class="spot absolute block"
                    class:current={index === active}
                    class:overview={active < 0}
                    style:left="{spot.x * 100}%"
                    style:top="{spot.y * 100}%"
                    style:width="{spot.w * 100}%"
                    style:height="{spot.h * 100}%"
                ></span>
            {/each}
        </span>
    </button>

    <figcaption class="flex flex-col gap-control">
        <div class="flex flex-wrap gap-inline">
            <button
                type="button"
                use:press
                class="step text-ui"
                class:current={active < 0}
                aria-pressed={active < 0}
                onclick={() => pick(-1)}
            >
                {#key active < 0 ? cycle : -1}<span class="fill rest" aria-hidden="true"></span>{/key}
                <span class="relative">{labels.showcase_overview}</span>
            </button>
            {#each spots as spot, index (index)}
                <button
                    type="button"
                    use:press
                    class="step text-ui"
                    class:current={index === active}
                    aria-pressed={index === active}
                    onclick={() => pick(index)}
                >
                    {#key index === active ? cycle : -1}<span class="fill" aria-hidden="true"></span>{/key}
                    <span class="relative">{spot.label}</span>
                </button>
            {/each}
        </div>
        {#key active}
            <p class="note ink-soft text-ui" aria-live="polite">{note}</p>
        {/key}
    </figcaption>
</figure>

<style>
    .frame {
        clip-path: inset(0 round var(--radius-card));
    }

    .frame:is(:active, :global(.is_pressed)) {
        clip-path: inset(var(--press-inset) round var(--radius-card));
    }

    .layer {
        transform-origin: 0 0;
        will-change: transform;
    }

    .spot {
        border-radius: calc(var(--radius-card) / var(--zoom));
        box-shadow:
            0 0 0 calc(var(--stroke) / var(--zoom)) var(--color-ink),
            0 0 0 100vmax oklch(from var(--color-surface-deep) l c h / 0%);
        opacity: 0;
        pointer-events: none;
    }

    .spot.overview {
        opacity: var(--tone-muted);
    }

    .spot.current {
        opacity: var(--tone-soft);
        box-shadow:
            0 0 0 calc(var(--stroke) / var(--zoom)) var(--color-ink),
            0 0 0 100vmax var(--showcase-dim);
    }

    .step {
        position: relative;
        overflow: hidden;
        padding: 0.25rem 0.75rem;
        border-radius: 999px;
        background: oklch(from var(--color-ink) l c h / var(--tone-line));
        opacity: var(--tone-muted);
    }

    .step.current {
        opacity: 1;
    }

    @media (hover: hover) {
        .step:hover {
            opacity: var(--tone-hover);
        }
    }

    .fill {
        position: absolute;
        inset: 0;
        background: oklch(from var(--color-ink) l c h / var(--tone-line));
        transform-origin: left;
        scale: 0 1;
    }

    .step.current .fill {
        scale: 1 1;
    }

    .note {
        max-width: 60ch;
        text-wrap: pretty;
    }

    @media (prefers-reduced-motion: no-preference) {
        .frame {
            transition: clip-path var(--duration-press) var(--ease-press);
        }

        .layer {
            transition: transform var(--duration-zoom) var(--ease-flight);
        }

        .spot {
            transition:
                opacity var(--duration-zoom) var(--ease-flight),
                box-shadow var(--duration-zoom) var(--ease-flight),
                border-radius var(--duration-zoom) var(--ease-flight);
        }

        .step {
            transition: opacity var(--duration-press) var(--ease-press);
        }

        .playing .step.current .fill {
            animation: progress var(--duration-showcase) linear both;
        }

        .playing .step.current .fill.rest {
            animation-duration: var(--duration-showcase-rest);
        }

        .note {
            animation: settle var(--duration-glide) var(--ease-settle) both;
        }
    }

    @keyframes progress {
        from {
            scale: 0 1;
        }
    }

    @keyframes settle {
        from {
            opacity: 0;
            translate: 0 0.25rem;
        }
    }
</style>
