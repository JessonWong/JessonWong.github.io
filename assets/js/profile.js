const root = document.documentElement;
const toggle = document.getElementById('theme');
const systemDark = matchMedia('(prefers-color-scheme: dark)');

function updateTheme() {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches;
  toggle.setAttribute('aria-pressed', String(dark));
}

updateTheme();
toggle.hidden = false;
toggle.addEventListener('click', () => {
  root.dataset.theme = toggle.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark';
  updateTheme();
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});
systemDark.addEventListener('change', updateTheme);

if (navigator.clipboard) {
  document.querySelectorAll('.citation button').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', async () => {
      const code = button.closest('details').querySelector('code');
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = 'Copied';
      } catch {
        const selection = window.getSelection();
        selection.selectAllChildren(code);
        button.textContent = 'Selected for manual copy';
      }
      setTimeout(() => { button.textContent = 'Copy BibTeX'; }, 2500);
    });
  });
}
