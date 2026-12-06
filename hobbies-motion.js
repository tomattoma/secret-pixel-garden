
/* v0.9.2.6 — Garden Breeze */

(() => {
    function initMotion() {
        const preference = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        );

        if (preference.matches) return;

        const hero = document.querySelector('.hobbies-hero');

        if (!hero || hero.dataset.breezePlayed) return;

        hero.dataset.breezePlayed = 'true';

        const leaf = document.createElement('span');

        leaf.className = 'garden-breeze-leaf';
        leaf.setAttribute('aria-hidden', 'true');

        hero.appendChild(leaf);

        leaf.addEventListener('animationend', () => {
            leaf.remove();
        }, { once: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener(
            'DOMContentLoaded',
            initMotion,
            { once: true }
        );
    } else {
        initMotion();
    }
})();
