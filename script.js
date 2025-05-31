let currentLang = 'en';

function setLanguage(lang) {
    fetch('lang.json')
        .then(response => response.json())
        .then(data => {
            const translations = data[lang];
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

document.addEventListener('DOMContentLoaded', () => {
    setLanguage(currentLang);

    const toggle = document.getElementById('lang_toggle');
    toggle.addEventListener('click', () => {
        const newLang = currentLang === 'en' ? 'fr' : 'en';
        setLanguage(newLang);
    });
});