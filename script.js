document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            const currentSection = link.closest('section');

            if (targetSection && currentSection) {
                currentSection.style.opacity = '0';
                setTimeout(() => {
                    currentSection.classList.add('hidden');
                    targetSection.classList.remove('hidden');
                    targetSection.style.opacity = '1';
                }, 1000); // Wait for the fade out to finish
            }
        });
    });
});
