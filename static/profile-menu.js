(() => {
  const toggleSelector = ".profile-toggle";

  function setExpanded(toggle, expanded) {
    const menu = document.getElementById(toggle.getAttribute("aria-controls"));
    toggle.setAttribute("aria-expanded", String(expanded));
    menu.hidden = !expanded;
  }

  function closeOutside(event) {
    const openToggle = document.querySelector(`${toggleSelector}[aria-expanded="true"]`);
    if (openToggle && !openToggle.closest(".profile").contains(event.target)) {
      setExpanded(openToggle, false);
    }
  }

  document.addEventListener("click", (event) => {
    const toggle = event.target.closest(toggleSelector);
    if (toggle) {
      setExpanded(toggle, toggle.getAttribute("aria-expanded") !== "true");
    } else {
      closeOutside(event);
    }
  });
  document.addEventListener("focusin", closeOutside);
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const toggle = document.querySelector(`${toggleSelector}[aria-expanded="true"]`);
    if (!toggle) return;
    event.preventDefault();
    setExpanded(toggle, false);
    toggle.focus();
  });
})();
