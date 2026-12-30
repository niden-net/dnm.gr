/* With a mouse on a large screen, CSS opens the submenus. In all other cases, a tap opens them. */
const mouse = matchMedia('(hover: hover) and (min-width: 768px)');

document.addEventListener('click', (event) => {
    if (mouse.matches) return;

    const target = event.target as Element;
    const tapped = target.closest('a[aria-expanded]');

    if (tapped) event.preventDefault();

    for (const link of document.querySelectorAll('a[aria-expanded]')) {
        const isOpen = link.ariaExpanded === 'true';

        /* A submenu stays open for a tap inside it. */
        link.ariaExpanded = String(link === tapped ? !isOpen : isOpen && link.parentElement!.contains(target));
    }
});

/* The header is smaller when the top bar is not visible. */
const header = document.querySelector('.header')!;

new IntersectionObserver(([topBar]) => header.classList.toggle('compact', !topBar.isIntersecting)).observe(
    document.querySelector('.top-nav')!,
);
