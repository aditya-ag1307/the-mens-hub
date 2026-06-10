/* ============================================================
   THE MEN'S HUB — script.js
   ============================================================ */


/* ---------- Mobile Menu ---------- */
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}



/* ---------- Smooth scroll for anchor links ---------- */
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

function openCategories(){
    document.getElementById("categoriesModal").style.display="block";
}

function closeCategories(){
    document.getElementById("categoriesModal").style.display="none";
}



/* ---------- Close mobile menu on outside click ---------- */
document.addEventListener('click', function (e) {
  const menu = document.getElementById('mobileMenu');
  const nav = document.querySelector('.nav');
  if (menu && menu.classList.contains('open') && !nav.contains(e.target) && !menu.contains(e.target)) {
    menu.classList.remove('open');
  }
});
