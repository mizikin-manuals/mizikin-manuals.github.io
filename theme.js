/* 09.12.2026. Цветовая тема каталога и карты сайта Mizikin Manuals. */
(() => {
  "use strict";
  const key = "mizikin-manuals.theme";
  const choices = ["auto", "light", "dark"];
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let preference = "auto";
  try {
    const saved = localStorage.getItem(key);
    if (choices.includes(saved)) preference = saved;
  } catch (_) { /* Запрет хранилища не препятствует выбору на текущей странице. */ }
  function apply() {
    const dark = preference === "dark" || (preference === "auto" && system.matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      meta.content = dark ? "#101b20" : "#f5f8f7";
    }
  }
  apply();
  document.addEventListener("DOMContentLoaded", () => {
    const choice = document.getElementById("theme-choice");
    if (!choice) return;
    choice.value = preference;
    choice.closest("label").hidden = false;
    apply();
    choice.addEventListener("change", () => {
      if (!choices.includes(choice.value)) return;
      preference = choice.value;
      try { localStorage.setItem(key, preference); } catch (_) { /* Тема всё равно применяется. */ }
      apply();
    });
    window.addEventListener("storage", event => {
      if (event.key !== key && event.key !== null) return;
      preference = choices.includes(event.newValue) ? event.newValue : "auto";
      choice.value = preference;
      apply();
    });
  });
  system.addEventListener("change", () => { if (preference === "auto") apply(); });
})();
