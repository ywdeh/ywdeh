export default [
    {
        image: '/music/playing.webp',
        alt: 'music hub with a short ai summary, the song playing now and the period switch',
    },
    {
        facts: [
            { label: 'role', value: 'design, development' },
            { label: 'timeline', value: '2026' },
            { label: 'built with', value: 'sveltekit, cloudflare workers' },
            { label: 'live', value: '[music.hedwy.art](https://music.hedwy.art)' },
        ],
    },
    {
        text: [
            "Music is a live page of what I'm listening to, pulled straight from my Spotify: the song playing right now, my top songs and artists, and recent plays.",
            'It started as a test of api interactions, and turned into one of the most personal things on this site. Music is how I share mood without having to explain it.',
        ],
    },
    {
        heading: 'Goals',
        list: [
            '**Always fresh, never manual.** The page updates itself; I never touch it.',
            '**Feel like a profile, not a dashboard.** No charts, no numbers for the sake of numbers.',
            '**Listenable.** Every song can be previewed right on the page, even without a Spotify account.',
            '**Fast and cheap to run.** No servers to manage, and caching so Spotify is asked as rarely as possible.',
        ],
    },
    {
        heading: '#1 The first screen',
        text: [
            'The top of the page answers three questions: who is this, what are they into lately, and what are they listening to right now.',
        ],
    },
    {
        showcase: {
            src: '/music/playing.webp',
            alt: 'music hub first screen',
            spots: [
                {
                    label: 'mood summary',
                    note: 'a sentence about my current mood, written by ai from the lyrics of my top 25 songs, and marked as such',
                    x: 0.186,
                    y: 0.322,
                    w: 0.42,
                    h: 0.066,
                },
                {
                    label: 'now playing',
                    note: 'the live track with a progress bar, checked every few seconds. it disappears when nothing is playing',
                    x: 0.186,
                    y: 0.495,
                    w: 0.625,
                    h: 0.14,
                },
                {
                    label: 'periods',
                    note: 'top songs and artists for the last month, six months or the whole year',
                    x: 0.186,
                    y: 0.722,
                    w: 0.205,
                    h: 0.062,
                },
                {
                    label: 'search',
                    note: 'search and about, kept tiny in the corner. search also opens with the / key',
                    x: 0.748,
                    y: 0.155,
                    w: 0.05,
                    h: 0.055,
                },
            ],
        },
    },
    {
        heading: '#2 Color from the cover',
        text: [
            "There is no fixed accent color. The page samples the cover of what's playing and turns it into a soft tint for the progress bar, the active period and the highlights. A sunset single makes the page warm, a blue anime cover makes it lavender.",
        ],
    },
    {
        slider: [
            { src: '/music/playing.webp', alt: 'warm orange accent taken from a sunset cover' },
            { src: '/music/tint.webp', alt: 'lavender accent taken from a blue cover, with nothing playing' },
        ],
    },
    {
        heading: '#3 Top songs and artists',
        text: [
            'Songs are a calm list: cover, title, artist, album and length. Hovering a row lifts it, and clicking plays a short preview found on Deezer or iTunes, since Spotify no longer gives those out.',
            'A few all time favourites sit under the list, marked with a heart, so the page never shows only what is trending this week.',
        ],
    },
    {
        showcase: {
            src: '/music/songs.webp',
            alt: 'top songs list with the second row hovered',
            spots: [
                {
                    label: 'period',
                    note: 'the active period wears the tint of the current cover',
                    x: 0.155,
                    y: 0,
                    w: 0.23,
                    h: 0.058,
                },
                {
                    label: 'hover',
                    note: 'rows lift on hover, a click plays a short preview right on the page',
                    x: 0.148,
                    y: 0.272,
                    w: 0.705,
                    h: 0.105,
                },
            ],
        },
    },
    {
        showcase: {
            src: '/music/artists.webp',
            alt: 'top artists as round portraits, and the start of recently listened',
            spots: [
                {
                    label: 'artists',
                    note: 'top artists as a shelf of portraits that scrolls sideways and fades at the edge',
                    x: 0.155,
                    y: 0.28,
                    w: 0.72,
                    h: 0.28,
                },
                {
                    label: 'listening time',
                    note: 'a background job logs plays every 30 minutes, so the page knows how long I listened today',
                    x: 0.712,
                    y: 0.725,
                    w: 0.135,
                    h: 0.04,
                },
            ],
        },
    },
    {
        heading: '#4 Search and artist pages',
        text: [
            'Press / anywhere to search through everything the page knows: artists, top songs and recent plays. It runs right in the browser, with no extra requests.',
            'Each artist gets a page with only the songs of theirs I listen to. The play button takes its color from the portrait, the same way the main page does with covers.',
        ],
    },
    {
        slider: [
            { src: '/music/search.webp', alt: 'search popup for ollie over a blurred page' },
            { src: '/music/artist.webp', alt: "ollie artist page with a sage green play button and hedwy's songs" },
        ],
    },
    {
        heading: '#5 Under the hood',
        text: [
            'There is no server to look after. The whole thing is two Cloudflare workers and a small key-value store: one worker is the site itself, the other is a tiny timer that wakes it every 30 minutes.',
            'Visitors never log in. I connected my own Spotify account once, with read only access, and the site acts as me from then on. The login routes only work on my machine.',
        ],
    },
    {
        heading: '#6 Working around the limits',
        list: [
            '**Spotify only remembers 50 plays.** The timer worker saves them every 30 minutes into a rolling 30 day log, without duplicates. Recently listened and listening time come from that log.',
            '**Spotify removed song previews.** The site finds them on Deezer by ISRC, the industry wide id of a recording, so the match is exact. If that fails it searches Deezer, then iTunes.',
            '**Spotify limits requests.** Three cache layers sit in front of it: memory, the edge, and saved snapshots that are shown instantly and refreshed in the background. A hundred visitors watching what I play still cost about one request every four seconds.',
            "**No stampedes.** Only one worker refreshes a piece of data at a time, and if Spotify says slow down, every worker backs off together while the page says when it'll be back.",
        ],
    },
    {
        heading: '#7 AI, used carefully',
        text: [
            "The mood note at the top is written by Llama 3.3 on Workers AI. It never sees lyrics: the site reads them from LRCLIB, counts words linked to eleven feelings like longing, nostalgia or hope, and keeps only the counts. Lyrics are never stored or shown.",
            'The model gets my top 25 songs and those counts, with a short style guide: lowercase, first person, under 45 words, no song names. The note is rewritten at most every six hours, and only when my top songs change.',
        ],
    },
    {
        heading: 'Afterword',
        text: [
            'What started as an api experiment taught me the most about the boring parts: rate limits, caching, matching messy data between services. The design is quiet on purpose, the songs are the content.',
            'If it ever gets too outdated, my Spotify subscription must have died.',
        ],
    },
];
