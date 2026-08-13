document.addEventListener('DOMContentLoaded', () => {
    // 1. Αυτόματη ενημέρωση του έτους στο Footer
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Smooth Scroll για το βέλος του Hero Section
    const scrollLink = document.querySelector('.scroll-indicator a');
    if (scrollLink) {
        scrollLink.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = scrollLink.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    }
});
