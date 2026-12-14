
(function () {
  console.log("AMERILIST COUNTER: SCRIPT LOADED");

  console.log(
    "COUNTER ELEMENTS:",
    document.querySelectorAll('[data-counter="1"]').length
  );

  console.log(
    "FORM INPUTS:",
    document.querySelectorAll(
      'input[data-role="i123-input"], textarea[data-role="i123-input"]'
    ).length
  );

  console.log(
    "COUNTER CONTAINERS:",
    document.querySelectorAll(
      '[data-role="input-container"][data-counter="1"]'
    ).length
  );
})();
