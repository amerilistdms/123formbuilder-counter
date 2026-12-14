
(function () {
  "use strict";

  const FIELD_LIMITS = {
    "text-00000013": 60,       // Datacard Title
    "textarea-00000032": 650,  // Description Summary
    "textarea-00000033": 550,  // How our data is compiled
    "text-00000037": 100,      // Consider the Facts: Fact 1
    "text-00000038": 100,      // Consider the Facts: Fact 2
    "text-0000003a": 100,      // Consider the Facts: Fact 3
    "textarea-00000066": 450,  // Recommended Usage
    "textarea-00000040": 250,  // Popular Selections
    "text-00000043": 100,      // Source
    "textarea-0000005e": 200,  // Cancellation Charges
    "text-00000062": 150       // Commission
  };

  const style = document.createElement("style");

  style.textContent = `
    .character-counter {
      display: block;
      width: 100%;
      box-sizing: border-box;
      margin-top: 5px;
      padding-right: 8px;
      text-align: right;
      font-family: Arial, sans-serif;
      font-size: 12px;
      line-height: 18px;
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

  function initializeField(id, max) {
    const field = document.getElementById(id);

    if (!field || field.dataset.counterInitialized === "true") {
      return;
    }

    field.setAttribute("maxlength", max);
    field.maxLength = max;

    const counter = document.createElement("div");
    counter.className = "character-counter";

    field.insertAdjacentElement("afterend", counter);

    field.dataset.counterInitialized = "true";

    function updateCounter() {
      const count = field.value.length;

      counter.textContent = `${count} / ${max}`;

      counter.classList.toggle(
        "warning",
        count >= max * 0.8 && count < max
      );

      counter.classList.toggle(
        "limit",
        count >= max
      );
    }

    field.addEventListener("input", updateCounter);
    field.addEventListener("change", updateCounter);

    updateCounter();
  }

  function initializeCounters() {
    Object.entries(FIELD_LIMITS).forEach(([id, max]) => {
      initializeField(id, max);
    });
  }

  initializeCounters();

  const observer = new MutationObserver(initializeCounters);

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });

  console.info("[AmeriList] Character counters initialized.");

})();
