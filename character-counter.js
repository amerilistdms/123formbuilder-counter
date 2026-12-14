
(function () {
  "use strict";

  const SELECTOR = '[data-role="i123-input"][data-counter="1"]';

  const style = document.createElement("style");
  style.textContent = `
    .character-counter {
      display: block;
      width: 100%;
      text-align: right;
      font-size: 12px;
      color: #777;
      margin-top: 4px;
      line-height: 1.4;
    }

    .character-counter.warning {
      color: #d97706;
    }

    .character-counter.limit {
      color: #dc2626;
      font-weight: 600;
    }
  `;
  document.head.appendChild(style);

  function addCounter(field) {
    if (field.dataset.counterInitialized === "true") return;

    const wrapper = field.closest('[data-role="input-container"]')
      || field.parentElement;

    if (!wrapper) return;

    const counter = document.createElement("div");
    counter.className = "character-counter";

    wrapper.appendChild(counter);
    field.dataset.counterInitialized = "true";

    function update() {
      const count = field.value.length;

      counter.textContent = `${count} characters`;

      counter.classList.toggle("warning", count >= 160);
      counter.classList.toggle("limit", count >= 200);
    }

    field.addEventListener("input", update);
    field.addEventListener("change", update);

    update();
  }

  function scan() {
    document.querySelectorAll(SELECTOR).forEach(addCounter);
  }

  scan();

  const observer = new MutationObserver(scan);

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
})();
