(function () {
  // ===== SETTINGS =====
  // Limit by field label text (a partial match is enough) and by field id.
  var LIMITS = {
    "Datacard Title": 60,
    "Subtitle": 120,
    "Description Summary": 650,
    "How our data is compiled": 550,
    "Consider the Facts: Fact 1": 100,
    "Consider the Facts: Fact 2": 100,
    "Consider the Facts: Fact 3": 100,
    "Recommended Usage": 450,
    "Popular Selections": 250,
    "Source": 100,
    "Cancellation Charges": 200,
    "Commission": 150,
    "text-00000013": 60,
    "text-00000067": 120,
    "textarea-00000032": 650,
    "textarea-00000033": 550,
    "text-00000037": 100,
    "text-00000038": 100,
    "text-0000003a": 100,
    "textarea-00000066": 450,
    "textarea-00000040": 250,
    "text-00000043": 100,
    "textarea-0000005e": 200,
    "text-00000062": 150
  };
  var SUFFIX = " characters";
  // ====================

  var FIELD_SELECTOR = "textarea, input[type='text'], input:not([type])";
  var RED = "#c62828";
  var WARN = "#c76a00";
  var NORMAL = "#666";

  function labelText(el) {
    var labelledBy = (el.getAttribute("aria-labelledby") || "").split(/\s+/);
    var accessibleLabel = [];
    for (var i = 0; i < labelledBy.length; i++) {
      var labelNode = labelledBy[i] && document.getElementById(labelledBy[i]);
      if (labelNode && labelNode.textContent.trim()) {
        accessibleLabel.push(labelNode.textContent.trim());
      }
    }
    if (accessibleLabel.length) return accessibleLabel.join(" ");

    if (el.id) {
      var l = document.querySelector('label[for="' + el.id + '"]');
      if (l && l.textContent.trim()) return l.textContent.trim();
    }
    var node = el.parentElement;
    for (var n = 0; n < 6 && node && node !== document.body; n++) {
      if (node.querySelectorAll(FIELD_SELECTOR).length > 1) break;
      var lab = node.querySelector("label, legend, [class*='label']");
      if (lab && lab.textContent.trim()) return lab.textContent.trim();
      node = node.parentElement;
    }
    return (el.getAttribute("aria-label") || el.getAttribute("placeholder") || el.getAttribute("title") || "").trim();
  }

  function getMax(el, label) {
    if (LIMITS[el.id]) return LIMITS[el.id];
    if (LIMITS[el.name]) return LIMITS[el.name];
    var lt = (label || "").toLowerCase();
    var best = null;
    if (lt) {
      for (var key in LIMITS) {
        if (lt.indexOf(key.toLowerCase()) !== -1 && (!best || key.length > best.length)) best = key;
      }
    }
    if (best) return LIMITS[best];
    var m = parseInt(el.getAttribute("maxlength"), 10);
    return m > 0 ? m : null;
  }

  function fieldRoot(el) {
    return el.closest("[data-role='control']") || el.parentElement;
  }

  function counterFor(el) {
    var root = fieldRoot(el);
    return root ? root.querySelector("[data-cc-counter='1']") : null;
  }

  // Below the bordered input, not inside it. If 123 rebuilds the field,
  // this node is inside the control and goes away with it.
  function placeCounter(el, c) {
    var anchor = el.closest("[data-role='input-row']") || el.closest("[data-role='input-container']") || el;
    if (c.previousElementSibling !== anchor || c.parentElement !== anchor.parentElement) {
      anchor.insertAdjacentElement("afterend", c);
    }
  }

  function paint(el) {
    var max = parseInt(el.getAttribute("data-cc-max"), 10);
    var c = counterFor(el);
    if (!c || !(max > 0)) return;
    if (el.value.length > max) el.value = el.value.slice(0, max);
    var n = el.value.length;
    var text = n + " / " + max + SUFFIX;
    if (c.textContent !== text) c.textContent = text;
    var color = n >= max ? RED : n >= max * 0.9 ? WARN : NORMAL;
    if (c.style.color !== color) c.style.color = color;
  }

  function attach(el) {
    if (!el || !el.isConnected || el.getAttribute("data-cc-counter") === "1") return;
    var max = getMax(el, labelText(el));
    if (!max) return;

    el.setAttribute("data-cc-max", String(max));
    el.setAttribute("maxlength", String(max));

    var c = counterFor(el);
    if (!c) {
      c = document.createElement("div");
      c.setAttribute("data-cc-counter", "1");
      c.style.cssText =
        "display:block;position:static;clear:both;width:100%;box-sizing:border-box;" +
        "font-size:12px;line-height:1.4;margin-top:4px;text-align:right;color:" + NORMAL + ";";
    }
    placeCounter(el, c);
    paint(el);
  }

  function destroyOrphans() {
    var counters = document.querySelectorAll("[data-cc-counter='1']");
    for (var i = 0; i < counters.length; i++) {
      var c = counters[i];
      var root = c.closest("[data-role='control']");
      var field = root && root.querySelector(FIELD_SELECTOR);
      if (!root || !field || !field.isConnected) c.remove();
    }
  }

  function scan() {
    destroyOrphans();
    var fields = document.querySelectorAll(FIELD_SELECTOR);
    for (var i = 0; i < fields.length; i++) attach(fields[i]);
  }

  function onEdit(e) {
    var el = e.target;
    if (!el || !el.getAttribute || !el.getAttribute("data-cc-max")) return;
    paint(el);
    setTimeout(function () {
      if (el.isConnected) paint(el);
    }, 0);
  }

  document.addEventListener("input", onEdit, true);
  document.addEventListener("keyup", onEdit, true);
  document.addEventListener("change", onEdit, true);
  document.addEventListener("paste", onEdit, true);
  document.addEventListener("cut", onEdit, true);

  scan();
  if (document.body) {
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  }
  setInterval(scan, 1500);
})();
