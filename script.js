/* TAAL Master site — shared behaviour: bilingual toggle + year */
(function(){
  var pre = document.getElementById('preloader');
  if (pre && !document.documentElement.classList.contains('nosplash')) {
    var t0 = Date.now(), MIN = 1700, done = false;
    var hide = function(){ if (done) return; done = true; pre.classList.add('done'); setTimeout(function(){ pre.style.display = 'none'; }, 500); };
    var finish = function(){ setTimeout(hide, Math.max(0, MIN - (Date.now() - t0))); };
    if (document.readyState === 'complete') { finish(); }
    else { window.addEventListener('load', finish); }
    setTimeout(hide, 4500); // hard fallback so content is never blocked
  }

  var y = document.getElementById('yr');
  if (y) y.textContent = new Date().getFullYear();

  var body = document.body;
  function setLang(lang){
    var fr = lang === 'fr';
    body.classList.toggle('fr', fr);
    body.classList.toggle('en', !fr);
    document.documentElement.lang = fr ? 'fr' : 'en';
    document.querySelectorAll('.en-only').forEach(function(el){ el.hidden = fr; });
    document.querySelectorAll('.fr-only').forEach(function(el){ el.hidden = !fr; });
    document.querySelectorAll('.langtog button').forEach(function(b){
      b.classList.toggle('on', b.getAttribute('data-lang') === (fr ? 'fr' : 'en'));
    });
    try{ localStorage.setItem('taal-lang', fr ? 'fr' : 'en'); }catch(e){}
  }
  document.querySelectorAll('.langtog button').forEach(function(b){
    b.addEventListener('click', function(){ setLang(b.getAttribute('data-lang')); });
  });
  var saved = 'en';
  try{ saved = localStorage.getItem('taal-lang') || 'en'; }catch(e){}
  if (saved === 'fr') setLang('fr');

  // Mobile hamburger menu
  var tog = document.querySelector('.nav-toggle'), nbar = document.querySelector('.navbar');
  if (tog && nbar) {
    tog.addEventListener('click', function(){
      var open = nbar.classList.toggle('open');
      tog.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nbar.querySelectorAll('.nav-links a').forEach(function(a){
      a.addEventListener('click', function(){
        nbar.classList.remove('open');
        tog.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Single-open accordion for curriculum module rows
  var mrows = document.querySelectorAll('details.mrow');
  if (mrows.length) {
    mrows.forEach(function(dt){
      dt.addEventListener('toggle', function(){
        if (dt.open) {
          mrows.forEach(function(o){ if (o !== dt && o.open) o.open = false; });
        }
      });
    });
  }

  // Selected theses: single-open within each area group
  document.querySelectorAll('.tlist').forEach(function(list){
    var rows = list.querySelectorAll('details.trow');
    rows.forEach(function(dt){
      dt.addEventListener('toggle', function(){
        if (dt.open) { rows.forEach(function(o){ if (o !== dt && o.open) o.open = false; }); }
      });
    });
  });

  // "On this page" scrollspy — highlight the last section whose top has passed the reference line
  var toc = document.querySelector('.toc');
  if (toc) {
    var links = Array.prototype.slice.call(toc.querySelectorAll('a'));
    var targets = links.map(function(a){ return document.getElementById(a.getAttribute('href').slice(1)); });
    var LINE = 130; // px below the sticky nav
    var setActive = function(){
      var idx = 0;
      for (var i = 0; i < targets.length; i++){
        if (targets[i] && targets[i].getBoundingClientRect().top <= LINE) idx = i;
      }
      links.forEach(function(a){ a.classList.remove('active'); });
      if (links[idx]) links[idx].classList.add('active');
    };
    setActive();
    window.addEventListener('scroll', setActive, { passive: true });
    window.addEventListener('resize', setActive);
  }
})();
