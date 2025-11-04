// script.js - handles theme, skill animations, project filters, contact validation, clock, visibility
document.addEventListener('DOMContentLoaded', function() {
  // set year
  const y = new Date().getFullYear();
  document.getElementById('year')?.textContent = y;
  document.getElementById('year2')?.textContent = y;
  document.getElementById('year3')?.textContent = y;

  // NAV link active highlight (basic)
  document.querySelectorAll('.nav-link').forEach(a=>{
    a.addEventListener('click', ()=> {
      document.querySelectorAll('.nav-link').forEach(n=>n.classList.remove('active'));
      a.classList.add('active');
    });
  });

  // THEME - only for Home page (index.html)
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;
  const saved = localStorage.getItem('theme');
  if (saved === 'light') body.classList.add('light');

  if (themeToggle) {
    themeToggle.addEventListener('click', ()=>{
      body.classList.toggle('light');
      localStorage.setItem('theme', body.classList.contains('light') ? 'light' : 'dark');
      themeToggle.animate([{transform:'translateY(0)'},{transform:'translateY(-4px)'},{transform:'translateY(0)'}],{duration:300});
    });
  }

  // MINI CLOCK
  const clockEl = document.getElementById('mini-clock');
  const lastSeenEl = document.getElementById('last-seen');
  function updateClock(){
    const now = new Date();
    const s = now.toLocaleTimeString();
    if (clockEl) clockEl.textContent = s;
  }
  updateClock();
  setInterval(updateClock, 1000);

  document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
      const t = new Date().toLocaleString();
      localStorage.setItem('last-seen', t);
      if (lastSeenEl) lastSeenEl.textContent = t;
    } else {
      const t = localStorage.getItem('last-seen') || 'Now';
      if (lastSeenEl) lastSeenEl.textContent = t;
    }
  });

  // SKILL PROGRESS - animate when on skills page
  if (document.querySelectorAll('.progress').length) {
    function animateSkills() {
      document.querySelectorAll('.progress').forEach(p=>{
        const val = p.getAttribute('data-value') || 0;
        const fill = p.querySelector('.progress-fill');
        setTimeout(()=>{ fill.style.width = val + '%'; }, 200);
      });
    }
    // animate on load and when page becomes visible
    animateSkills();
    document.addEventListener('visibilitychange', ()=>{ if (!document.hidden) animateSkills(); });
  }

  // PROJECT FILTER
  const chips = document.querySelectorAll('.chip');
  const cards = document.querySelectorAll('.project-card');
  chips.forEach(chip=>{
    chip.addEventListener('click', ()=>{
      chips.forEach(c=>c.classList.remove('active'));
      chip.classList.add('active');
      const filter = chip.getAttribute('data-filter');
      cards.forEach(card=>{
        if (filter === 'all') {
          card.style.display = '';
        } else {
          const techs = card.getAttribute('data-tech').split(' ');
          card.style.display = techs.includes(filter) ? '' : 'none';
        }
      });
    });
  });

  // CONTACT FORM VALIDATION (simple)
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function(e){
      e.preventDefault();
      let ok = true;
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');
      const errName = document.getElementById('err-name');
      const errEmail = document.getElementById('err-email');
      const errMsg = document.getElementById('err-message');
      errName.textContent = errEmail.textContent = errMsg.textContent = '';

      if (!name.value.trim() || name.value.trim().length < 2) { errName.textContent = 'Please enter your name.'; ok = false; }
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(email.value)) { errEmail.textContent = 'Please enter a valid email.'; ok = false; }
      if (!message.value.trim() || message.value.trim().length < 10) { errMsg.textContent = 'Message must be at least 10 characters.'; ok = false; }

      if (!ok) return;
      document.getElementById('form-success').textContent = 'Thank you! Your message looks good (demo).';
      form.reset();
    });
  }

  // small accessibility improvement: focus outlines on keyboard nav
  document.body.addEventListener('keyup', (e)=>{
    if (e.key === 'Tab') document.body.classList.add('show-focus');
  });

});
