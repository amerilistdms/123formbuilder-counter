/* Live character + word counter for the AmeriList Datacard Form (123FormBuilder) */
(function () {
  var LIMITS = {
    'text-00000013': 60,      // Datacard Title
    'textarea-00000032': 650, // Description Summary
    'textarea-00000033': 550, // How our data is compiled
    'text-00000037': 100,     // Fact 1
    'text-00000038': 100,     // Fact 2
    'text-0000003a': 100,     // Fact 3
    'textarea-00000066': 450, // Recommended Usage
    'textarea-00000040': 250, // Popular Selections
    'text-00000043': 100,     // Source
    'textarea-0000005e': 200, // Cancellation Charges
    'text-00000062': 150      // Commission
  };

  function words(t) {
    t = t.trim();
    return t ? t.split(/\s+/).length : 0;
  }

  function attach(id, max) {
    var el = document.getElementById(id);
    if (!el || el.getAttribute('data-counter')) return;
    el.setAttribute('data-counter', '1');

    var box = document.createElement('div');
    box.style.cssText = 'font:12px Arial,sans-serif;color:#6b7280;text-align:right;margin-top:4px;';
    // place the counter below the field's bordered wrapper, not inside it
    var anchor = el;
    while (anchor.parentElement && anchor.parentElement.offsetHeight <= el.offsetHeight + 6) {
      anchor = anchor.parentElement;
    }
    anchor.parentNode.insertBefore(box, anchor.nextSibling);

    function update() {
      var n = el.value.length;
      box.textContent = words(el.value) + ' words · ' + n + ' / ' + max + ' characters';
      box.style.color = n > max ? '#dc2626' : (n > max * 0.9 ? '#d97706' : '#6b7280');
    }
    el.addEventListener('input', update);
    el.addEventListener('keyup', update);
    el.addEventListener('change', update);
    update();
  }

  function run() {
    for (var id in LIMITS) attach(id, LIMITS[id]);
  }

  run();
  var tries = 0;
  var timer = setInterval(function () {
    run();
    if (++tries > 40) clearInterval(timer);
  }, 250);
  if (window.MutationObserver) {
    new MutationObserver(run).observe(document.documentElement, { childList: true, subtree: true });
  }
})();
