
(function () {
  "use strict";

  const style = document.createElement("style");
  style.textContent = `
    .character-counter {
      display: block;
      text-align: right;
      font-size: 12px;
      color: #777;
      margin-top: 4px;
    }
    .character-counter.warning { color: #d97706; }
    .character-counter.limit { color: #dc2626; font-weight: bold; }
  `;
  document.head.appendChild(style);

  function addCounter(field) {
    if (field.dataset.counterAdded) return;

    const max = parseInt(field.getAttribute("maxlength"), 10);
    if (!max || max <= 0) return;

    field.dataset.counterAdded = "true";

    const counter = document.createElement("span");
    counter.className = "character-counter";
    field.insertAdjacentElement("afterend", counter);

    function update() {
      const count = field.value.length;
      counter.textContent = `${count} / ${max}`;

      counter.classList.toggle("warning", count >= max * 0.8 && count < max);
      counter.classList.toggle("limit", count >= max);
    }

    field.addEventListener("input", update);
    update();
  }

  function scan() {
    document.querySelectorAll(
      'input[maxlength], textarea[maxlength]'
    ).forEach(addCounter);
  }

  scan();

  new MutationObserver(scan).observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();
