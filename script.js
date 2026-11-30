// Navbar shrink + back-to-top
const nav = document.getElementById('mainNav');
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
  toTop.style.display = window.scrollY > 400 ? 'block' : 'none';
});
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Typing effect
const words = ['Oil & Gas', 'Clean Water', 'Power Plants', 'Chemical Industries'];
const el = document.getElementById('typed');
let w = 0, c = 0, del = false;
if (el) (function type() {
  const word = words[w];
  el.textContent = word.substring(0, c);
  if (!del && c++ === word.length) { del = true; return setTimeout(type, 1400); }
  if (del && c-- === 0) { del = false; w = (w + 1) % words.length; }
  setTimeout(type, del ? 50 : 100);
})();

// Scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(n => io.observe(n));

// Counters
const cio = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, target = +el.dataset.target;
    let n = 0; const step = Math.max(1, Math.ceil(target / 60));
    const t = setInterval(() => { n = Math.min(n + step, target); el.textContent = n; if (n === target) clearInterval(t); }, 25);
    cio.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll('.counter').forEach(n => cio.observe(n));

// Close mobile menu on link click
document.querySelectorAll('#nav .nav-link, #nav .btn').forEach(l => l.addEventListener('click', () => {
  const m = bootstrap.Collapse.getInstance(document.getElementById('nav'));
  if (m) m.hide();
}));

// Contact form (sent by email through FormSubmit.co)
// >>> Put the email address that should RECEIVE the messages here:
const FORM_EMAIL = 'your-email@example.com';

const cf = document.getElementById('contactForm');
if (cf) cf.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const msg = document.getElementById('formMsg');
  const show = (type, html) => { msg.className = 'alert mt-3 alert-' + type; msg.innerHTML = html; };
  if (!cf.checkValidity()) { cf.classList.add('was-validated'); return; }
  const data = Object.fromEntries(new FormData(cf));
  if (data._honey) return;                       // spam trap
  const btn = cf.querySelector('button[type=submit]');
  const label = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
  data._subject = 'Website enquiry: ' + data.subject;
  data._captcha = 'false'; data._template = 'table';
  try {
    const r = await fetch('https://formsubmit.co/ajax/' + FORM_EMAIL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    });
    const j = await r.json();
    if (!r.ok || String(j.success) !== 'true') throw new Error(j.message || 'Failed');
    show('success', '<i class="bi bi-check-circle-fill"></i> Thank you! Your message has been sent.');
    cf.reset(); cf.classList.remove('was-validated');
  } catch (err) {
    const mail = 'mailto:' + FORM_EMAIL + '?subject=' + encodeURIComponent(data.subject) +
      '&body=' + encodeURIComponent(data.message + '\n\n' + data.name + ' | ' + data.email + ' | ' + (data.phone || ''));
    show('danger', 'Sorry, the message could not be sent. <a class="alert-link" href="' + mail + '">Send it from your email app instead</a>.');
  } finally {
    btn.disabled = false; btn.innerHTML = label;
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
