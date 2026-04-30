// Initialize AOS with smooth settings
AOS.init({
    duration: 1000,
    offset: 100,
    once: true
});

// Navbar change on scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.padding = '20px 10%';
        nav.style.background = 'rgba(11, 11, 13, 0.95)';
    } else {
        nav.style.padding = '30px 10%';
        nav.style.background = 'transparent';
    }
});