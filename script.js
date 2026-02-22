document.addEventListener('DOMContentLoaded', () => {
    const languageSelector = document.getElementById('language-selector');
    
    // Load saved language or default to 'en'
    const savedLanguage = localStorage.getItem('language') || 'en';
    if (languageSelector) {
        languageSelector.value = savedLanguage;
    }
    changeLanguage(savedLanguage);

    if (languageSelector) {
        languageSelector.addEventListener('change', (event) => {
            const lang = event.target.value;
            localStorage.setItem('language', lang);
            changeLanguage(lang);
        });
    }
});

function changeLanguage(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });
}
