export const page_title = (part) => (part ? `${site.title} (${part})` : site.title);

export const site = {
    url: 'https://hedwy.art',
    title: 'hedwy',
    share_title: 'hedwy. graphic and visual design',
    share_image: '/share.png',
    description:
        'Projects are like people, looking for a place to feel like home. I design their homes - in web, game UIs, branding, and anywhere else',
    name: 'Danya Hedwy',
    role: 'visual designer, design engineer',
    signature: 'hedwy',
    avatar: '/avatar.png',
    email: 'itshedwy@icloud.com',
    resume: '/resume',
    resume_label: 'check résumé',
    call_to_action: 'have a role in mind?',
    intro: [
        { text: 'Projects are like people' },
        { text: ', looking for a place to feel like home.', faint: true },
        { text: ' I design their homes - in web, game UIs, branding' },
        { text: ', and anywhere ', faint: true },
        { text: 'else ', faint: true, image: '/tree.webp', backdrop: '/fireworks.webp' },
    ],
    not_found: [
        [{ text: 'Whoops! ' }, { text: "That's a four o' four", faint: true }],
        [
            { text: 'Quickly,', faint: true },
            { text: ' ' },
            { text: 'return', href: '/' },
            { text: ' ' },
            { text: 'before it all collapses', faint: true },
        ],
    ],
    sections: [
        { id: 'case-studies', label: 'selected work', columns: 3 },
        { id: 'personal-projects', label: 'personal projects', columns: 3 },
        { id: 'gallery', label: 'gallery', columns: 1 },
    ],
    contact: { id: 'contacts', label: 'contact me' },
    socials: [
        { label: 'telegram', href: 'https://t.me/ywdeh' },
        { label: 'linkedin', href: 'https://linkedin.com/in/hedwy' },
        { label: 'github', href: 'https://github.com/ywdeh' },
        { label: 'dribbble', href: 'https://dribbble.com/hedwy' },
        { label: 'instagram', href: 'https://instagram.com/hedwy.art' },
        { label: 'youtube', href: 'https://youtube.com/@hedwy' },
    ],
};

export const section = (id) => site.sections.find((entry) => entry.id === id);
