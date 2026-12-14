(function () {
  // Límites por campo cuando NO vienen como atributo maxlength.
  // Clave = id o name del campo (ej. "input_5": 250)
  var LIMITS = {};
  var SUFFIX = " caracteres";

  function getMax(el) {
    var m = parseInt(el.getAttribute("maxlength"), 10);
    if (m > 0) return m;
    return LIMITS[el.id] || LIMITS[el.name] || null;
  }

  function attach(el) {
    if (el.dataset.ccDone) return;
    var max = getMax(el);
    if (!max) return;
    el.dataset.ccDone = "1";
    var c = document.createElement("div");
    c.style.cssText = "font-size:12px;margin-top:4px;text-align:right;";
    el.insertAdjacentElement("afterend", c);
    function update() {
      var n = el.value.length;
      c.textContent = n + " / " + max + SUFFIX;
      c.style.color = n >= max ? "#c62828" : n >= max * 0.9 ? "#c76a00" : "#666";
    }
    ["input", "keyup", "change"].forEach(function (e) { el.addEventListener(e, update); });
    update();
  }

  function scan() {
    document.querySelectorAll("textarea, input[type='text']").forEach(attach);
  }
  scan();
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  setInterval(scan, 1500);
})();
