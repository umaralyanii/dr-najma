/* Dr. Najma Batool – shared site script: menu, FAQ, English/Urdu toggle */
(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
    nav.querySelectorAll('.has-drop > a').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (window.innerWidth <= 980) {
          e.preventDefault();
          a.parentElement.classList.toggle('open');
        }
      });
    });
  }

  // FAQ: only one open at a time per list
  document.querySelectorAll('.faq-list').forEach(function (list) {
    var items = list.querySelectorAll('details');
    items.forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (d.open) items.forEach(function (o) { if (o !== d) o.open = false; });
      });
    });
  });

  // English / Urdu
  var D = window.NB_D || {};
  var enTitle = document.title;
  var orig = new WeakMap();
  function nodes() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p || p.closest('#langToggle,script,style')) return NodeFilter.FILTER_REJECT;
        return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var a = []; while (w.nextNode()) a.push(w.currentNode); return a;
  }
  var en = document.getElementById('btnEN'), ur = document.getElementById('btnUR');
  function setLang(l) {
    var isUr = l === 'ur';
    document.documentElement.lang = isUr ? 'ur' : 'en';
    document.documentElement.dir = isUr ? 'rtl' : 'ltr';
    document.body.classList.toggle('is-ur', isUr);
    if (en && ur) { en.classList.toggle('on', !isUr); ur.classList.toggle('on', isUr); }
    nodes().forEach(function (n) {
      if (!orig.has(n)) orig.set(n, n.nodeValue);
      var o = orig.get(n), key = o.trim();
      n.nodeValue = (isUr && D[key]) ? o.replace(key, D[key]) : o;
    });
    document.title = isUr && window.NB_T ? window.NB_T : enTitle;
    try { localStorage.setItem('najmaLang', l); } catch (e) {}
  }
  if (en) en.addEventListener('click', function () { setLang('en'); });
  if (ur) ur.addEventListener('click', function () { setLang('ur'); });
  var saved = 'en';
  try { saved = localStorage.getItem('najmaLang') || 'en'; } catch (e) {}
  setLang(saved === 'ur' ? 'ur' : 'en');
})();
