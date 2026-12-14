(function () {
  // ===== SETTINGS =====
  // Limit by field label text (a partial match is enough).
  var LIMITS = {
    "Datacard Title": 60,
    "Description Summary": 650,
    "How our data is compiled": 550,
    "Consider the Facts: Fact 1": 100,
    "Consider the Facts: Fact 2": 100,
    "Consider the Facts: Fact 3": 100,
    "Recommended Usage": 450,
    "Popular Selections": 250,
    "Source": 100,
    "Cancellation Charges": 200,
    "Commission": 150
  };

  // Leave at 0. If set to a number, applies to every textarea without another limit.
  var DEFAULT_TEXTAREA_LIMIT = 0;

  var SUFFIX = " characters";
  // ====================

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
    var best = null;
    if (lt) {
      for (var key in LIMITS) {
        if (lt.indexOf(key.toLowerCase()) !== -1 && (!best || key.length > best.length)) best = key;
      }
    }
    if (best) return LIMITS[best];
    if (DEFAULT_TEXTAREA_LIMIT > 0 && el.tagName === "TEXTAREA") return DEFAULT_TEXTAREA_LIMIT;
    return null;
  }

  var logged = {};
  function attach(el) {
    if (el.dataset.ccDone) return;
    var key = el.id || el.name;
    if (key && !logged[key]) {
      logged[key] = 1;
      console.log("[counter] field:", { id: el.id, name: el.name, label: labelText(el), maxlength: el.getAttribute("maxlength") });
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
  console.log("[counter] script loaded");
  scan();
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  setInterval(scan, 1500);
})();
