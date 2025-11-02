// Translation system
(function() {
    // Get current language from localStorage or default to Spanish
    let currentLang = localStorage.getItem('language') || 'es';
    
    // Function to translate the page
    function translatePage(lang) {
        const elements = document.querySelectorAll('[data-translate]');
        elements.forEach(element => {
            const key = element.getAttribute('data-translate');
            if (translations[lang] && translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });
        
        // Handle HTML content (innerHTML)
        const htmlElements = document.querySelectorAll('[data-translate-html]');
        htmlElements.forEach(element => {
            const key = element.getAttribute('data-translate-html');
            if (translations[lang] && translations[lang][key]) {
                element.innerHTML = translations[lang][key];
            }
        });
        
        // Update language toggle button
        const langBtn = document.getElementById('lang-toggle');
        if (langBtn) {
            langBtn.textContent = lang === 'es' ? 'EN' : 'ES';
            langBtn.setAttribute('aria-label', lang === 'es' ? 'Switch to English' : 'Cambiar a Español');
        }
        
        // Update HTML lang attribute
        document.documentElement.lang = lang;
        
        // Save to localStorage
        localStorage.setItem('language', lang);
        currentLang = lang;
    }
    
    // Toggle language function
    function toggleLanguage() {
        const newLang = currentLang === 'es' ? 'en' : 'es';
        translatePage(newLang);
    }
    
    // Initialize translation on page load
    document.addEventListener('DOMContentLoaded', function() {
        translatePage(currentLang);
        
        // Add event listener to language toggle button
        const langBtn = document.getElementById('lang-toggle');
        if (langBtn) {
            langBtn.addEventListener('click', toggleLanguage);
        }
    });
    
    // Export functions for manual use if needed
    window.translatePage = translatePage;
    window.toggleLanguage = toggleLanguage;
})();

