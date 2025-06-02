// Set default language
let currentLang = localStorage.getItem('lang') || 'en';

// Get translations from json file
function setLanguage(lang) {
    const page = window.location.pathname.split('/').pop().replace('.html', '') || 'index';

    Promise.all([
        fetch(`${page}.json`).then(response => response.json()),
        fetch('navbar.json').then(response => response.json())
    ])
    .then(([pageData, navbarData]) => {
        const translations = {
            ...navbarData[lang],
            ...pageData[lang]
        };

        Object.keys(translations).forEach(id => {
            const element = document.getElementById(id);
            if (!element) {
                console.warn(`No element with id: ${id}`);
                return;
            }

            const transSpan = element?.querySelector('.trans');
            const icon = element?.querySelector('.icon');

            if (transSpan) {
                transSpan.textContent = translations[id];
            } else if (element.tagName === "IMG" || icon) {
                const img = icon || element;
                img.src = `images/${translations[id]}`;
                img.alt = translations[id];
            } else {
                element.textContent = translations[id];
            }
        });

        currentLang = lang;
    });
}


// Load navbar.html into #navbar
fetch('navbar.html')
    .then(response => response.text())
    .then(html => {
        document.getElementById('navbar').innerHTML = html;

        // Language toggle listener once the navigation bar is loaded
        const toggle = document.getElementById('lang_toggle');
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            currentLang = currentLang === 'en' ? 'fr' : 'en';
            localStorage.setItem('lang', currentLang);
            setLanguage(currentLang);
        });

        // Ensure current page highlighted
        const currentPage = window.location.pathname.split('/').pop().replace('.html', '') || 'index';
        const links = document.querySelectorAll('.nav-bar a');
        links.forEach(link => {
            if (link.dataset.page === currentPage) {
                link.classList.add('active');
            }
        });

        setLanguage(currentLang);
    });