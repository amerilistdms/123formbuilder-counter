
(function () {
  "use strict";

  const style = document.createElement("style");
  style.textContent = `
    .character-counter {
      display: block;
      width: 100%;
      margin-top: 4px;
      text-align: right;
      font-size: 12px;
      line-height: 1.4;
      color: #777;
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

  function addCounter(wrapper) {
    const field = wrapper.querySelector(
      'input[data-role="i123-input"], textarea[data-role="i123-input"]'
    );

    if (!field || field.dataset.counterInitialized === "true") return;

    const counter = document.createElement("div");
    counter.className = "character-counter";
    wrapper.appendChild(counter);

    field.dataset.counterInitialized = "true";

    function update() {
      const count = field.value.length;
      const max = field.maxLength > 0 ? field.maxLength : null;

      counter.textContent = max
        ? `${count} / ${max} characters`
        : `${count} characters`;

      counter.classList.toggle(
        "warning",
        max !== null && count >= max * 0.8 && count < max
      );

      counter.classList.toggle(
        "limit",
        max !== null && count >= max
      );
    }

    field.addEventListener("input", update);
    field.addEventListener("change", update);

    update();
  }

  function scan() {
    document
      .querySelectorAll('[data-role="input-container"][data-counter="1"]')
      .forEach(addCounter);
  }

  scan();

  new MutationObserver(scan).observe(document.body, {
    childList: true,
    subtree: true
  });

  console.info("[Character Counter] Script loaded.");
})();
