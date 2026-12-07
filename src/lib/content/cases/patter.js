export default [
    {
        image: '/patter/landing.webp',
        alt: 'patter landing page, the amarante logo over a blurred candle and an open book',
    },
    {
        facts: [
            { label: 'role', value: 'design, development' },
            { label: 'timeline', value: '2026 - present' },
            { label: 'built with', value: 'sveltekit, tailwind' },
            { label: 'live', value: '[patter.hedwy.art](https://patter.hedwy.art)' },
        ],
    },
    {
        text: [
            'Patter is an ambient text editor. It has no formatting ribbon, no sidebar of documents and no account. It has a page, a scene behind it, and a few quiet sounds.',
            'Every writing app I tried asked me to organise before I could write. I wanted the opposite: something that feels like sitting by a window with a candle, where the only thing to do is type.',
        ],
    },
    {
        heading: 'Goals',
        list: [
            '**Words first.** The interface should step back the moment you start typing, and come back only when you ask for it.',
            '**Atmosphere over features.** Scenes, grain, blur and sound instead of menus and toolbars.',
            '**See every change on your own text.** No settings page that hides the writing.',
            '**Nothing to lose.** Work saves itself on the device, no sign up, no confirm dialogs for its own settings.',
        ],
    },
    {
        heading: '#1 Writing, and nothing else',
        text: [
            'As soon as you type, the top bar and the options fade out and the counters drop to a whisper. Moving the mouse, pressing Esc or Tab brings everything back.',
            'Words, characters, reading time and session time stay pinned to the corners, small enough to ignore and there when you glance down.',
        ],
    },
    {
        showcase: {
            src: '/patter/focus.webp',
            alt: 'patter while typing, only the text over a dark blurred scene',
            spots: [
                {
                    label: 'the page',
                    note: 'a single column of serif text. no toolbar, no cursor chrome, just the words over the scene',
                    x: 0.245,
                    y: 0.135,
                    w: 0.51,
                    h: 0.21,
                },
                {
                    label: 'counters',
                    note: 'word and character counts fade to a whisper while you type, so they never pull focus',
                    x: 0.022,
                    y: 0.91,
                    w: 0.115,
                    h: 0.045,
                },
                {
                    label: 'time',
                    note: 'reading time for what you wrote, and how long you have been sitting with it',
                    x: 0.818,
                    y: 0.91,
                    w: 0.16,
                    h: 0.045,
                },
            ],
        },
    },
    {
        heading: '#2 The options panel',
        text: [
            'Everything you can change lives in one glass panel that slides in from the right edge when you reach for it. It is translucent, so the scene and your text keep reacting behind it.',
            'Each control is a stepper with plain words instead of numbers where possible: tone goes from cool to warm, grain from gentle to heavy. Every row has its own reset, and the big reset is a hold button, so nothing gets undone by a stray click.',
        ],
    },
    {
        showcase: {
            src: '/patter/options.webp',
            alt: 'patter options panel open on the screen tab, scene cards and sliders',
            spots: [
                {
                    label: 'controls',
                    note: 'hold to reset, mute and fullscreen, then three tabs: screen, editor and sound',
                    x: 0.743,
                    y: 0.105,
                    w: 0.237,
                    h: 0.14,
                },
                {
                    label: 'scenes',
                    note: 'four hand picked scenes. the selected one gets a ring, and each can be aligned to the top, center or bottom',
                    x: 0.748,
                    y: 0.26,
                    w: 0.226,
                    h: 0.215,
                },
                {
                    label: 'your own',
                    note: 'drop in any picture or video of your own, and it becomes a scene like the others',
                    x: 0.748,
                    y: 0.48,
                    w: 0.226,
                    h: 0.108,
                },
                {
                    label: 'look',
                    note: 'focus, tint, tone and grain. focus blurs the scene, grain adds a cinematic film texture on top',
                    x: 0.748,
                    y: 0.615,
                    w: 0.226,
                    h: 0.25,
                },
            ],
        },
    },
    {
        heading: '#3 Scenes',
        text: [
            "A scene is more than a wallpaper. Patter reads the picture's average color and tints the whole interface with it, so the panel, rings and text always feel like they belong to the room you are in.",
        ],
    },
    {
        slider: [
            { src: '/patter/options.webp', alt: 'book scene, a candle next to an open book' },
            { src: '/patter/winter.webp', alt: 'winter street scene, snowy rooftops and a warm street lamp' },
            { src: '/patter/lantern.webp', alt: 'lantern in the forest scene, an amber lantern among roots' },
            { src: '/patter/castle.webp', alt: 'castle scene, dark towers against a blue evening sky' },
        ],
    },
    {
        heading: '#4 Editor and sound',
        text: [
            'The editor tab keeps typography simple: a font, a size, how wide the controls are, and whether markdown is on.',
            'The sound tab mixes ambient loops: rain, flute and campfire, each with its own volume. Typewriter clicks and soft interface sounds can be switched on separately, for those who like to hear the keys.',
        ],
    },
    {
        showcase: {
            src: '/patter/sound.webp',
            alt: 'patter options panel on the sound tab, rain, flute and campfire',
            spots: [
                {
                    label: 'ambience',
                    note: 'rain, flute and campfire, mixed together. each step is a volume, off is always one click away',
                    x: 0.748,
                    y: 0.26,
                    w: 0.226,
                    h: 0.175,
                },
                {
                    label: 'feedback',
                    note: 'typewriter keys and interface sounds are separate toggles, so ambience never forces clicks on you',
                    x: 0.748,
                    y: 0.468,
                    w: 0.226,
                    h: 0.112,
                },
                {
                    label: 'files',
                    note: 'open a .txt or .md file, or save your writing as markdown or plain text',
                    x: 0.815,
                    y: 0.045,
                    w: 0.158,
                    h: 0.06,
                },
            ],
        },
    },
    {
        image: '/patter/editor.webp',
        alt: 'patter options panel on the editor tab, font, text size, controls and markdown',
    },
    {
        heading: 'Afterword',
        text: [
            'The hardest part of Patter was taking things out. Most of the work went into deciding what not to show, and making the little that is left feel calm.',
            "It is still growing, with a desktop app already out. If you write, try it at [patter.hedwy.art](https://patter.hedwy.art), I'd love to hear what you think.",
        ],
    },
];
