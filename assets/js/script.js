// Mobile navigation toggle
const mobileBtn = document.getElementById('mobileBtn');
const mobileNav = document.getElementById('mobileNav');
mobileBtn && mobileBtn.addEventListener('click', () => {
  mobileNav.classList.toggle('hidden');
});

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle && themeToggle.addEventListener('click', () => {
  if (document.documentElement.classList.contains('light')) {
    document.documentElement.classList.remove('light');
    document.body.classList.remove('bg-white', 'text-slate-900');
    document.body.classList.add('bg-gradient-to-br');
  } else {
    document.documentElement.classList.add('light');
    document.body.classList.remove('bg-gradient-to-br');
    document.body.classList.add('bg-white', 'text-slate-900');
  }
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (href.length > 1) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
      if (!mobileNav.classList.contains('hidden')) mobileNav.classList.add('hidden');
    }
  });
});
