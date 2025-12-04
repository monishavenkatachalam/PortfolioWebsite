// ---------- helpers ----------
function ready(fn){ if(document.readyState!=="loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }

// ---------- Loader: hide after window load ----------
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if(loader){
    // give a tiny delay for nice effect
    setTimeout(()=> {
      loader.style.opacity = '0';
      loader.style.pointerEvents = 'none';
      setTimeout(()=> loader.remove(), 500);
    }, 400); 
  }
});

// ---------- Theme toggle with persistence ----------
ready(() => {
  const toggleBtn = document.getElementById('themeToggle');
  const body = document.body;

  // initialize from localStorage
  const saved = localStorage.getItem('theme');
  if(saved === 'dark') body.classList.add('dark');

  // update icon
  function updateIcon(){
    toggleBtn.innerHTML = body.classList.contains('dark') 
      ? `<i class="fa-solid fa-sun"></i>` 
      : `<i class="fa-solid fa-moon"></i>`;
  }
  updateIcon();

  toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark');
    localStorage.setItem('theme', body.classList.contains('dark') ? 'dark' : 'light');
    updateIcon();
  });
});

// ---------- Visitor analytics (localStorage simple) ----------
ready(() => {
  const visitorEl = document.getElementById('visitorCount');
  try {
    let count = parseInt(localStorage.getItem('visitors') || '0', 10);
    count = isNaN(count) ? 1 : count + 1;
    localStorage.setItem('visitors', String(count));
    if(visitorEl) visitorEl.innerText = count;
  } catch(e){
    if(visitorEl) visitorEl.innerText = '—';
    console.warn('Visitor counter failed', e);
  }
});

// ---------- Small UX: smooth scroll for anchor links ----------
ready(()=> {
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if(href && href.startsWith('#')){
        const target = document.querySelector(href);
        if(target){
          e.preventDefault();
          target.scrollIntoView({behavior:'smooth', block:'start'});
        }
      }
    });
  });
});
