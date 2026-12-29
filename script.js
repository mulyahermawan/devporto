
// supaya gidak reload saat klik tautan 
// document.documentElement.addEventListener('click', function(e) {
//     e.preventDefault();
// });

const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const menuToggle = document.getElementById('menu-toggle');
const menuIcon = document.getElementById('menu-icon');
const navMenu = document.getElementById('nav-menu');

// THEME TOGGLE 
function getPreferredTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    if (theme === 'dark') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}

applyTheme(getPreferredTheme());

themeToggle.addEventListener('click', () => {
    const currentTheme = root.getAttribute('data-theme');
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
});

// MENU BUTTON 
menuToggle.addEventListener('click', () => {
    const isHidden = navMenu.classList.toggle('hidden');
    const isExpanded = !isHidden;
    
    // Update aksesibilitas & ikon
    menuToggle.setAttribute('aria-expanded', isExpanded);
    if (isExpanded) {
        menuIcon.classList.remove('fa-bars');
        menuIcon.classList.add('fa-xmark');
        navMenu.classList.add('active');
    } else {
        menuIcon.classList.remove('fa-xmark');
        menuIcon.classList.add('fa-bars');
        navMenu.classList.remove('active')
    }
});




const video = document.getElementById('video');

// Menyalakan suara otomatis saat pengguna pertama kali mengklik di mana saja
document.addEventListener('click', () => {
  video.muted = false;
}, { once: true });

