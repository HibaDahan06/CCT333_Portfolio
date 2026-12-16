
// UTM Commuter Hub
// Interactive navigation

const links = Array.from(
    document.querySelectorAll('.links a')
);

const sections = links
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

function updateNavigation() {

    const offset =
        document.querySelector('header')
        .getBoundingClientRect().height + 40;

    let active = null;

    for (const section of sections) {

        if (section.getBoundingClientRect().top <= offset) {
            active = section.id;
        }

    }

    if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4
    ) {
        active = sections.at(-1)?.id;
    }

    links.forEach(link => {

        if (link.hash === '#' + active) {

            link.setAttribute('aria-current', 'location');

        } else {

            link.removeAttribute('aria-current');

        }

    });

}

window.addEventListener(
    'scroll',
    updateNavigation,
    { passive: true }
);

window.addEventListener(
    'resize',
    updateNavigation
);

updateNavigation();
