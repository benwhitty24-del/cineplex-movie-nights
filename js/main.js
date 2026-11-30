// Mobile menu
const t = document.querySelector('.menu-toggle'), m = document.getElementById('menu');
if (t) t.addEventListener('click', () => { const o = m.classList.toggle('open'); t.setAttribute('aria-expanded', o); t.innerHTML = o ? '&#10005;' : '&#9776;'; });
// Contact form (class project: checks the fields and confirms, but does not send anywhere)
const f = document.getElementById('contact-form');
if (f) f.addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = document.getElementById('form-msg');
  const bad = [...f.querySelectorAll('[required]')].find((el) => !el.value.trim() || (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value)));
  msg.style.display = 'block';
  if (bad) { msg.style.background = '#FDE7EA'; msg.style.color = '#8A1022'; msg.textContent = 'Please fill in your name, a valid email and a message.'; bad.focus(); return; }
  msg.style.background = ''; msg.style.color = '';
  msg.textContent = 'Thanks, ' + f.name.value.trim().split(' ')[0] + '! This is a class project, so your message was not sent anywhere. For real help, contact Cineplex Guest Services.';
  f.reset();
});
