// table.js
// contains table templates to reuse

window.tableLabelsReady = fetch('../../data/utils/table_labels.json')
    .then(response => response.json())
    .then(data => {
        window.tableLabels = data;
    });

window.renderTranslationTable = function(containerId, tableData, currentLang) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    const table = document.createElement('table');
    table.classList.add('translation-table');

    const header = document.createElement('thead');
    const headerRow = document.createElement('tr');
    const headerDutch = document.createElement('th');
    const headerLang = document.createElement('th');
    headerDutch.textContent = window.tableLabels?.[currentLang]?.dutch || 'Dutch';
    headerLang.textContent = window.tableLabels?.[currentLang]?.lang || 'Translation';

    headerRow.append(headerDutch, headerLang);
    header.appendChild(headerRow);
    table.appendChild(header);

    const body = document.createElement('tbody');

    const terms = tableData.en[`${containerId}-dutch`] || [];
    const translations = tableData?.[currentLang]?.[`${containerId}-lang`] || [];

    function renderCellContent(cell, parts) {
        if (!Array.isArray(parts)) {
            cell.textContent = parts || '';
            return;
        }
        parts.forEach(part => {
            const span = document.createElement('span');
            span.textContent = part.text || '';
            if (part.class) span.classList.add(part.class);
            if (part.id) span.id = part.id;
            cell.appendChild(span);
        });
    }

    terms.forEach((term, i) => {
        const row = document.createElement('tr');
        const rowDutch = document.createElement('td');
        const rowLang = document.createElement('td');
        
        renderCellContent(rowDutch, term);
        renderCellContent(rowLang, translations[i]);

        row.append(rowDutch, rowLang);
        body.append(row);
    });

    table.appendChild(body);
    container.appendChild(table);
};

window.renderWordForWordTable = function(containerId, tableData, currentLang) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    container.classList.add('table-wrapper');

    const table = document.createElement('table');
    table.classList.add('word-for-word');

    const dutchRow = document.createElement('tr');
    const langRow = document.createElement('tr');

    const words = tableData.en[`${containerId}-dutch`] || [];
    const classes = [];

    words.forEach(word => {
        const [key, value] = Object.entries(word)[0];
        classes.push(value);

        const data = document.createElement('td');
        const span = document.createElement('span');
        span.textContent = key;
        span.classList.add(value);

        data.appendChild(span);
        dutchRow.appendChild(data);
    });
 
    const translations = tableData?.[currentLang]?.[`${containerId}-lang`] || [];

    translations.forEach((translation, i) => {
        const data = document.createElement('td');
        const span = document.createElement('span');
        span.textContent = translation;
        span.classList.add(classes[i]);

        data.appendChild(span);
        langRow.appendChild(data);
    });

    table.appendChild(dutchRow);
    table.appendChild(langRow);
    container.appendChild(table);
};

window.renderSimpleConjugationTable = function(containerId, tableData, currentLang) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    container.classList.add('conjugation-table-simple');
};

window.renderFullConjugationTable = function(containerId, tableData, currentLang) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    container.classList.add('conjugation-table-full');
};