// Set default language
let currentLang = localStorage.getItem('lang') || 'en';

// Determine correct paths based on page depth
const page = window.location.pathname.split('/').pop().replace('.html', '') || 'index';
const isTopic = window.location.pathname.includes('/topics/');

const navbarPath = isTopic ? '../../navbar.html' : 'navbar.html';
const navbarjsonPath = isTopic ? '../../data/utils/navbar.json' : 'data/utils/navbar.json';
const pagejsonPath = isTopic ? `../../data/content/${page}.json` : `data/content/${page}.json`;

// Get translations from json file
function setLanguage(lang) {
    window.currentLang = lang;
    
    Promise.all([
        fetch(pagejsonPath).then(response => response.json()),
        fetch(navbarjsonPath).then(response => response.json())
    ])
    .then(([pageData, navbarData]) => {
        window.pageDataCache = pageData;

        const translations = {
            ...navbarData[lang],
            ...pageData[lang]
        };

        Object.keys(translations).forEach(id => {
            const element = document.getElementById(id);

            if (!element) return;

            const transSpan = element?.querySelector('.trans');
            const icon = element?.querySelector('.icon');

            if (transSpan) {
                transSpan.textContent = translations[id];
            } else if (element.tagName === "IMG" || icon) {
                const img = icon || element;
                const imgsrcPath = isTopic ? `../../images/${translations[id]}` : `images/${translations[id]}`;
                img.src = imgsrcPath;
                img.alt = translations[id];
            } else {
                element.textContent = translations[id];
            }
        });

        const tableTypes = [
            {
                class: '.translation-table-container',
                render: window.renderTranslationTable
            },
            {
                class: '.word-for-word-table-container',
                render: window.renderWordForWordTable
            }
        ];

        const hasTables = document.querySelector(
            '.translation-table-container',
            '.word-for-word-table-container'
        );

        // Ensure tableLabels loaded and render all table types
        if(hasTables && window.tableLabels) {
            tableTypes.forEach(({ class: className, render }) => {
                document.querySelectorAll(className).forEach(container => {
                    const tableId = container.id;
                    render(tableId, window.pageDataCache, window.currentLang);
                });
            });
        } else if (hasTables && window.tableLabelsReady?.then) {
            window.tableLabelsReady.then(() => {
                tableTypes.forEach(({ class: className, render }) => {
                    document.querySelectorAll(className).forEach(container => {
                        const tableId = container.id;
                        render(tableId, window.pageDataCache, window.currentLang);
                    });
                });
            });
        }
    });

    const quizTypes = [
        {
            class: '.input-quiz',
            render: window.renderInputQuiz
        },
        {
            class: '.conversation-quiz',
            render: window.renderConversationQuiz
        },
        {
            class: '.fill-quiz',
            render: window.renderFillQuiz
        }
    ];

    quizTypes.forEach(({ class: className, render }) => {
        document.querySelectorAll(className).forEach(container => {
            const quizId = container.id;
            const quizData = window.quizDataCache?.[quizId];
            if (!quizData) return;
            render(quizId, window.quizDataCache[quizId], window.currentLang);
        });
    });

    window.renderTopicList();
}


// Load navbar.html into #navbar
fetch(navbarPath)
    .then(response => response.text())
    .then(html => {
        document.getElementById('navbar').innerHTML = html;

        // Insert correct paths to href of navbar list items
        const links = document.querySelectorAll('.nav-bar a[data-page]');
        links.forEach(link => {
            const navPage = link.getAttribute('data-page');
            const resolvedPath = isTopic ? `../../${navPage}` : navPage;

            link.setAttribute('href', resolvedPath);
        });

        // Hamburger menu listener for mobile
        document.addEventListener('click', (e) => {
            if (e.target && e.target.id === 'menu_toggle') {
                document.querySelectorAll('.menu-item').forEach(item => {
                    item.classList.toggle('show');
                });
            }
        });

        // Language toggle listener once the navigation bar is loaded
        const toggle = document.getElementById('lang_toggle');
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            currentLang = currentLang === 'en' ? 'fr' : 'en';
            localStorage.setItem('lang', currentLang);
            setLanguage(currentLang);
        });

        const pagemapPath = isTopic ? '../../data/utils/pagemap.json' : 'data/utils/pagemap.json';

        // Ensure current page highlighted
        fetch(pagemapPath)
            .then(response => response.json())
            .then(pageMap => {
                const currentPage = window.location.pathname.split('/').pop().replace('.html', '') || 'index';
                const navId = pageMap[currentPage];

                if (navId) {
                    const activeLink = document.getElementById(navId);
                    if (activeLink) {
                        activeLink.classList.add('active');
                    }
                }
            });

        setLanguage(currentLang);
    });

let topicType = null;
let topicListPath = null;

// Get href to next topic buttons
if (window.location.pathname.includes('vocabulary')) {
    topicType = 'vocabulary';
    topicListPath = isTopic ? '../../data/utils/vocab_topics.json' : 'data/utils/vocab_topics.json';
} else if (window.location.pathname.includes('grammar')) {
    topicType = 'grammar';
    topicListPath = isTopic ? '../../data/utils/grammar_topics.json': 'data/utils/grammar_topics.json';
}

if (topicType && isTopic) {
    fetch(topicListPath)
        .then(response => response.json())
        .then(topicList => {
            const current = page;
            const index = topicList.findIndex(item => item.ref === current);
            const nextTopic = topicList[index + 1]?.ref;

            if (nextTopic) {
                const nextBtn = document.getElementById('next_topic_btn');
                nextBtn.href = `../../topics/${topicType}/${nextTopic}.html`;
            } else {
                document.getElementById('next_topic_wrapper').style.display = 'none';
            }
        });
}

window.renderTopicList = function() {
    if (topicType && !isTopic) {
        fetch(topicListPath)
            .then(response => response.json())
            .then(topicList => {
                const list = document.getElementById('topics_listing');
                list.innerHTML = '';
                topicList.forEach(item => {
                    const li = document.createElement('li');
                    const a = document.createElement('a');
                    const translation = document.createElement('span');
                    const nl = document.createElement('span');

                    a.setAttribute('href', `topics/${topicType}/${item.ref}.html`);
                    translation.textContent = item[window.currentLang];
                    nl.textContent = item.nl;

                    a.append(translation, nl);
                    li.appendChild(a);
                    list.appendChild(li);
                });
            });
    }
}

window.hideOverlay = function() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
        setTimeout(() => {
            overlay.classList.add('fade-out');
            setTimeout(() => {
                overlay.style.display = 'none';
            }, 400);
        }, 100);
    }
}