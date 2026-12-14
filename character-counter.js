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
  var SUFFIX = " characters";
  // ====================

  var FIELD_SELECTOR = "textarea, input[type='text'], input:not([type])";

  function labelText(el) {
    if (el.id) {
      var l = document.querySelector('label[for="' + el.id + '"]');
      if (l && l.textContent.trim()) return l.textContent.trim();
    }
    var node = el.parentElement;
    for (var i = 0; i < 6 && node && node !== document.body; i++) {
      if (node.querySelectorAll(FIELD_SELECTOR).length > 1) break;
      var lab = node.querySelector("label, legend, [class*='label']");
      if (lab && lab.textContent.trim()) return lab.textContent.trim();
      node = node.parentElement;
    }
    return (el.getAttribute("aria-label") || el.getAttribute("placeholder") || el.getAttribute("title") || "").trim();
  }

  function getMax(el, label) {
    var m = parseInt(el.getAttribute("maxlength"), 10);
    if (m > 0) return m;
    if (LIMITS[el.id]) return LIMITS[el.id];
    if (LIMITS[el.name]) return LIMITS[el.name];
    var lt = label.toLowerCase();
    var best = null;
    if (lt) {
      for (var key in LIMITS) {
        if (lt.indexOf(key.toLowerCase()) !== -1 && (!best || key.length > best.length)) best = key;
      }
    }
    return best ? LIMITS[best] : null;
  }

  function attach(el) {
    if (el.dataset.ccDone) return;
    var label = labelText(el);
    var max = getMax(el, label);
    console.log("[counter] field:", { id: el.id, name: el.name, label: label, limit: max });
    if (!max) return;
    el.dataset.ccDone = "1";

    // Hard block: browser stops typing and pasting beyond the limit
    el.setAttribute("maxlength", max);

    var c = document.createElement("div");
    c.style.cssText = "font-size:12px;margin-top:4px;text-align:right;";
    el.insertAdjacentElement("afterend", c);

    function update() {
      if (el.value.length > max) el.value = el.value.slice(0, max);
      var n = el.value.length;
      c.textContent = n + " / " + max + SUFFIX;
      c.style.color = n >= max ? "#c62828" : n >= max * 0.9 ? "#c76a00" : "#666";
    }
    ["input", "keyup", "change", "paste"].forEach(function (e) {
      el.addEventListener(e, function () { setTimeout(update, 0); });
    });
    update();
  }

  function scan() {
    document.querySelectorAll(FIELD_SELECTOR).forEach(attach);
  }
  console.log("[counter] script loaded");
  scan();
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  setInterval(scan, 1500);
})();
