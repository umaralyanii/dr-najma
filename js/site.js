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

/* WebMCP: expose site tools to AI agents in the browser */
(function(){
  var clinics=[{name:"City Clinic",address:"Near Hussaini Chowk/GPO, Layyah",phone:"0300-5254161",timings:"5-8 PM"},{name:"Ali Clinic",address:"Opp. Punjab Pharmacy, Link Road, near DHQ Hospital, Layyah",phone:"0333-2183131",timings:"OPD 2-3 PM, Emergency 24 hours"}];
  var services=[{"name": "General Gynecology Checkup", "url": "https://umaralyanii.github.io/dr-najma/gynecology-checkup-layyah/"}, {"name": "Menstrual Disorders", "url": "https://umaralyanii.github.io/dr-najma/menstrual-disorders/"}, {"name": "PCOS & Hormonal Disorders", "url": "https://umaralyanii.github.io/dr-najma/pcos-treatment-layyah/"}, {"name": "Ovarian Cysts", "url": "https://umaralyanii.github.io/dr-najma/ovarian-cyst-treatment/"}, {"name": "Uterine Fibroids", "url": "https://umaralyanii.github.io/dr-najma/uterine-fibroids/"}, {"name": "Endometriosis & Pelvic Pain", "url": "https://umaralyanii.github.io/dr-najma/endometriosis-pelvic-pain/"}, {"name": "Vaginal Infections & STIs", "url": "https://umaralyanii.github.io/dr-najma/vaginal-infections-treatment/"}, {"name": "Infertility & Fertility Evaluation", "url": "https://umaralyanii.github.io/dr-najma/infertility-treatment-layyah/"}, {"name": "Pregnancy & Antenatal Care", "url": "https://umaralyanii.github.io/dr-najma/pregnancy-care-layyah/"}, {"name": "High-Risk Pregnancy", "url": "https://umaralyanii.github.io/dr-najma/high-risk-pregnancy/"}, {"name": "Normal Delivery & C-Section", "url": "https://umaralyanii.github.io/dr-najma/delivery-c-section-layyah/"}, {"name": "Postnatal Care & Miscarriage Follow-up", "url": "https://umaralyanii.github.io/dr-najma/postnatal-miscarriage-care/"}, {"name": "Preventive Care & Family Planning", "url": "https://umaralyanii.github.io/dr-najma/preventive-womens-health/"}, {"name": "Menopause Care", "url": "https://umaralyanii.github.io/dr-najma/menopause-treatment-layyah/"}, {"name": "Gynecology Tests & Procedures", "url": "https://umaralyanii.github.io/dr-najma/gynecology-tests-procedures/"}];
  var tools=[
    {name:"get_clinic_info",description:"Get Dr Najma Batool clinic addresses, phone numbers and timings in Layyah",inputSchema:{type:"object",properties:{}},execute:function(){return {content:[{type:"text",text:JSON.stringify(clinics)}]};}},
    {name:"list_services",description:"List all gynecology services offered by Dr Najma Batool with URLs",inputSchema:{type:"object",properties:{}},execute:function(){return {content:[{type:"text",text:JSON.stringify(services)}]};}},
    {name:"search_services",description:"Search Dr Najma Batool gynecology services by keyword",inputSchema:{type:"object",properties:{query:{type:"string",description:"Keyword e.g. PCOS, pregnancy, infertility"}},required:["query"],additionalProperties:false},execute:function(args){var q=((args&&args.query)||"").toLowerCase();var r=services.filter(function(s){return s.name.toLowerCase().indexOf(q)>-1;});return {content:[{type:"text",text:JSON.stringify(r.length?r:services)}]};}},
    {name:"get_appointment_info",description:"How to book an appointment: phone-call booking only, checkup fee PKR 1000",inputSchema:{type:"object",properties:{}},execute:function(){return {content:[{type:"text",text:"Booking is by phone call only. Ali Clinic 0333-2183131, City Clinic 0300-5254161. Checkup fee PKR 1,000."}]};}}
  ];
  try{
    var mc=(navigator&&navigator.modelContext)||(document&&document.modelContext);
    if(mc){
      if(typeof mc.provideContext==="function") mc.provideContext({tools:tools});
      else if(typeof mc.registerTool==="function") tools.forEach(function(t){mc.registerTool(t);});
    }
  }catch(e){}
  window.__webmcpTools=tools;
})();

/* WebMCP declarative form coverage annotations + ARD discovery link */
(function(){
  try{
    if(!document.querySelector('link[rel="ard"]')){var l=document.createElement('link');l.rel='ard';l.href='https://umaralyanii.github.io/dr-najma/.well-known/ard.json';l.type='application/json';document.head.appendChild(l);}
    document.querySelectorAll('form').forEach(function(f,i){
      if(!f.getAttribute('toolname')) f.setAttribute('toolname', f.id||('form_'+i));
      if(!f.getAttribute('tooldescription')) f.setAttribute('tooldescription', f.getAttribute('aria-label')||'Submit this form on Dr Najma Batool website');
      f.querySelectorAll('input,select,textarea').forEach(function(el){
        if(!el.getAttribute('toolparamdescription')) el.setAttribute('toolparamdescription', el.getAttribute('aria-label')||el.placeholder||el.name||el.type||'field');
      });
    });
  }catch(e){}
})();
