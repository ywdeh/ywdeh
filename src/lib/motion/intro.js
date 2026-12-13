import { reduced_motion } from './timing.js';

const PAGE = { duration: 0.55, ease: 'power2.out' };
const CONTENT = { duration: 0.45, delay: 0.5, ease: 'power2.out' };
const LINES = { y: 28, duration: 0.6, delay: 0.15, stagger: 0.08, ease: 'power3.out' };

export function reveal_intro({ page, identity, text, content, ready }) {
    let disposed = false;
    let finished = false;
    let context;
    let split;

    const finish = () => {
        if (disposed || finished) return;
        finished = true;
        ready();
    };

    const show_now = () => {
        if (disposed) return;
        for (const node of [page, identity, content]) node.style.opacity = '1';
        finish();
    };

    if (reduced_motion()) show_now();
    else {
        Promise.all([import('gsap'), import('gsap/SplitText')])
            .then(([{ gsap }, { SplitText }]) => {
                if (disposed) return;
                gsap.registerPlugin(SplitText);
                context = gsap.context(() => {
                    let revealed = false;
                    const reveal_content = () => {
                        if (revealed || disposed) return;
                        revealed = true;
                        gsap.to([identity, content], { opacity: 1, ...CONTENT, onComplete: finish });
                    };
                    gsap.to(page, { opacity: 1, ...PAGE });
                    split = SplitText.create(text, {
                        type: 'lines',
                        autoSplit: true,
                        onSplit: (self) => {
                            reveal_content();
                            return gsap.from(self.lines, {
                                opacity: 0,
                                ...LINES,
                                onComplete: () => self.revert(),
                            });
                        },
                    });
                }, page);
            })
            .catch(show_now);
    }

    return () => {
        disposed = true;
        split?.revert();
        context?.revert();
    };
}
