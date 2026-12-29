(function () {
  try {
    var saved = window.localStorage.getItem('portfolio-theme');
    var theme =
      saved === 'light' || saved === 'dark'
        ? saved
        : window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
          ? 'light'
          : 'dark';
    var savedAccent = window.localStorage.getItem('portfolio-accent');
    var validAccents = ['emerald', 'cobalt', 'amber', 'rose', 'indigo'];
    var accent =
      savedAccent === 'cyan'
        ? 'cobalt'
        : validAccents.indexOf(savedAccent) !== -1
          ? savedAccent
          : 'emerald';
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.accent = accent;
    document.documentElement.style.colorScheme = theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#FAF9F5' : '#090B10');
    }
  } catch {
    // Abaikan jika storage diblokir oleh pengaturan privasi browser
  }
})();
