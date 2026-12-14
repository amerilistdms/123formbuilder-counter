(function () {
  // ===== CONFIGURACIÓN =====
  // Límite por el texto de la etiqueta del campo (basta con una parte del texto),
  // o por id / name del campo. Ejemplo: { "Descripción": 250, "Comentarios": 500 }
  var LIMITS = {};

  // Si pone un número, se aplica a TODOS los campos de texto largo (textarea)
  // que no tengan otro límite. Ejemplo: 250. Déjelo en 0 para desactivarlo.
  var DEFAULT_TEXTAREA_LIMIT = 0;

  var SUFFIX = " caracteres";
  // =========================

  function labelText(el) {
    var lab = null;
    if (el.id) lab = document.querySelector('label[for="' + el.id + '"]');
    if (!lab) {
      var box = el.closest("li, .form-group, [class*='field'], [class*='question']");
      if (box) lab = box.querySelector("label");
    }
    return lab ? lab.textContent.trim() : "";
  }

  function getMax(el) {
    var m = parseInt(el.getAttribute("maxlength"), 10);
    if (m > 0) return m;
    if (LIMITS[el.id]) return LIMITS[el.id];
    if (LIMITS[el.name]) return LIMITS[el.name];
    var lt = labelText(el).toLowerCase();
    for (var key in LIMITS) {
      if (lt && lt.indexOf(key.toLowerCase()) !== -1) return LIMITS[key];
    }
    if (DEFAULT_TEXTAREA_LIMIT > 0 && el.tagName === "TEXTAREA") return DEFAULT_TEXTAREA_LIMIT;
    return null;
  }

  var logged = {};
  function attach(el) {
    if (el.dataset.ccDone) return;
    var key = el.id || el.name;
    if (key && !logged[key]) {
      logged[key] = 1;
      console.log("[contador] campo:", { id: el.id, name: el.name, etiqueta: labelText(el), maxlength: el.getAttribute("maxlength") });
    }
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
  console.log("[contador] script cargado");
  scan();
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  setInterval(scan, 1500);
})();
