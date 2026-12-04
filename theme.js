(() => {
  const root = document.documentElement;
  const systemPreference = window.matchMedia("(prefers-color-scheme: dark)");

  function storedTheme() {
    try {
      const theme = localStorage.getItem("theme");
      return theme === "dark" || theme === "light" ? theme : null;
    } catch (_) {
      return null;
    }
  }

  function systemTheme() {
    return systemPreference.matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
  }

  applyTheme(storedTheme() || systemTheme());

  function toggleTheme() {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", nextTheme);
    } catch (_) {
      // The choice still applies for the current visit when storage is unavailable.
    }
    applyTheme(nextTheme);
  }

  const wordmark = document.querySelector(".wordmark");
  if (wordmark) {
    wordmark.addEventListener("click", (event) => {
      event.preventDefault();
      toggleTheme();
    });
  }

  systemPreference.addEventListener("change", () => {
    if (!storedTheme()) applyTheme(systemTheme());
  });
})();
