// ---------- Mobile nav ----------
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ---------- Event filter + search (events page) ----------
const filterBar = document.getElementById('filterBar');
const notes = document.querySelectorAll('.note');
const searchInput = document.getElementById('eventSearch');
const noResults = document.getElementById('noResults');

function applyEventFilters() {
  const activeBtn = filterBar ? filterBar.querySelector('.filter-btn.active') : null;
  const filter = activeBtn ? activeBtn.dataset.filter : 'all';
  const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
  let visibleCount = 0;

  notes.forEach(note => {
    const matchesCategory = filter === 'all' || note.dataset.category === filter;
    const text = note.innerText.toLowerCase();
    const matchesSearch = query === '' || text.includes(query);
    const show = matchesCategory && matchesSearch;
    note.classList.toggle('is-hidden', !show);
    if (show) visibleCount++;
  });

  if (noResults) noResults.classList.toggle('show', visibleCount === 0);
}

if (filterBar) {
  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    applyEventFilters();
  });
}
if (searchInput) {
  searchInput.addEventListener('input', applyEventFilters);
}

// ---------- Generic form handler ----------
// Works for the newsletter form (join.html) and the contact form (contact.html).
function wireUpForm({ formId, emailId, errorId, msgId, requireMessage }) {
  const form = document.getElementById(formId);
  if (!form) return;
  const errorEl = document.getElementById(errorId);
  const msgEl = document.getElementById(msgId);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById(emailId).value.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const messageOk = !requireMessage || document.getElementById('contactMessage').value.trim().length > 0;

    if (!validEmail || !messageOk) {
      if (errorEl) errorEl.classList.add('show');
      if (msgEl) msgEl.classList.remove('show');
      return;
    }
    if (errorEl) errorEl.classList.remove('show');
    if (msgEl) msgEl.classList.add('show');
    form.reset();
    form.querySelectorAll('input, textarea, button').forEach(el => el.disabled = true);
  });
}

wireUpForm({ formId: 'joinForm', emailId: 'joinEmail', errorId: 'formError', msgId: 'formMsg' });
wireUpForm({ formId: 'contactForm', emailId: 'contactEmail', errorId: 'contactError', msgId: 'contactMsg', requireMessage: true });
