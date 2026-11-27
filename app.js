/* Hazel concept: content + interaction (no animation library needed here). */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var SZ = {"arch-chair":[1440,1800],"facade":[1440,1800],"arches-room":[1440,1800],"sign-wall":[937,1250],"night":[1440,1198],"counter":[937,1250],"counter2":[937,1250],"dining":[938,1250],"shelf":[937,1250],"arch-pampas":[1000,1250],"interior1":[999,1250],"pampas":[1000,1250],"arches2":[1000,1250],"window":[1000,1249],"window2":[937,1250],"bakery":[1440,1692],"xmas":[943,1250],"hazelwall":[943,1250],"sunlogo":[937,1250],"interior2":[937,1250],"arch-sq":[1000,1175],"arch3":[937,1250],"croissant":[1000,1063],"turkish":[1000,1063],"bowl":[1000,1192],"tandoori":[1000,1063],"avo":[1000,1024],"english":[1000,1063],"latte":[1000,1000],"fries":[1000,870],"pastas":[1000,1250],"sandwich":[1000,1249],"strawshake":[1000,1146],"cake":[1000,1000],"iced":[828,1104],"crepe":[1000,1013],"cheesecake":[1000,1250],"strawcloud":[934,1250],"bananacloud":[934,1250],"matcha1":[999,1250],"penne":[1000,1250],"egg":[1000,1250],"pasta2":[1000,1250],"fries2":[1000,1246],"latte2":[1000,1249],"capp":[937,1250],"latteart":[937,1250],"mojito":[1000,1000],"chocshake":[1000,999],"matcha2":[938,1250],"crepe2":[937,1250],"spread":[938,1250],"biscoff":[911,1214],"sandwich2":[999,1250],"gingerbread":[1000,1239],"sippaint":[1000,1250]};

  function img(slug, alt, lazy) {
    var s = SZ[slug];
    return '<img src="img/' + slug + '.webp" alt="' + alt + '" width="' + s[0] + '" height="' + s[1] + '"' + (lazy === false ? '' : ' loading="lazy"') + ' decoding="async">';
  }

  /* ---- menu: dish names and wording come from Hazel's own posts; no prices are invented ---- */
  var MENU = {
    brunch: [
      ['egg', 'Turkish egg delight', 'Poached eggs served Turkish style, with toasted bread.', 'Brunch', 'Poached eggs in a bowl with bread'],
      ['english', 'English breakfast', 'Eggs, sausage, baked beans, grilled tomato and toast.', 'Brunch', 'An English breakfast plate'],
      ['avo', 'Avo toast', 'Avocado on toast, finished with a wedge of lime.', 'Light', 'Avocado toast with lime'],
      ['croissant', 'Croissant florentine', 'A flaky croissant, florentine style.', 'Brunch', 'A croissant on a plate'],
      ['tandoori', 'Tandoori chicken sandwich', 'Tandoori chicken in a toasted sandwich.', 'Sandwich', 'A tandoori chicken sandwich'],
      ['bowl', 'Smoothie bowl', 'A fruit smoothie bowl topped with sliced strawberry and banana.', 'Fresh', 'A smoothie bowl with fruit']
    ],
    plates: [
      ['pasta2', 'Creamy chicken fettuccine', 'On the café’s own list of date picks.', 'Pasta', 'Creamy fettuccine with parsley'],
      ['penne', 'Penne arrabbiata', 'Penne in a spicy tomato sauce, served by guests with chicken or prawns.', 'Pasta', 'A bowl of penne arrabbiata'],
      ['fries2', 'Loaded fries', 'Crispy chicken, homemade mayo and secret sauce. A fast-moving favourite.', 'Popular', 'Loaded fries with chicken'],
      ['sandwich2', 'Toasted sandwich &amp; fries', 'Toasted sandwich on a plate with a side of fries.', 'Lunch', 'A toasted sandwich with fries'],
      ['sandwich', 'Grilled sandwich', 'A toasted, stacked sandwich served on a wrapped tray.', 'Lunch', 'A grilled sandwich'],
      ['pastas', 'Pasta for the table', 'Fettuccine and penne, shared across the table.', 'Sharing', 'A table of pasta dishes']
    ],
    sips: [
      ['latte', 'Latte', 'Latte art in a sky-blue cup.', 'Coffee', 'A latte in a blue cup'],
      ['strawcloud', 'Strawberry Cloud', 'Coconut water, strawberry cloud foam and hibiscus.', 'New', 'Strawberry Cloud drink'],
      ['bananacloud', 'Banana Cloud', 'Coconut water, banana cloud foam and caramelised banana.', 'New', 'Banana Cloud drink'],
      ['mojito', 'Mojitos', 'Virgin, strawberry and passion mojito, over ice with lime.', 'Fresh', 'A strawberry mojito'],
      ['matcha2', 'Iced matcha', 'Matcha poured over ice.', 'Matcha', 'An iced matcha drink'],
      ['biscoff', 'Biscoff shake', 'A thick Biscoff milkshake with a biscuit on top.', 'Shake', 'A Biscoff milkshake'],
      ['cheesecake', 'Strawberry cheesecake', 'A slice from the cakery, with strawberry on top.', 'Cakery', 'A slice of strawberry cheesecake'],
      ['crepe2', 'Lotus Biscoff crêpe', 'Soft crêpes loaded with crunchy Biscoff, bananas and strawberries.', 'Sweet', 'A crêpe with Biscoff, banana and strawberry']
    ]
  };
  var grid = $('#mGrid');
  function renderMenu(key) {
    grid.innerHTML = MENU[key].map(function (m) {
      return '<article class="m-card"><span class="tag">' + m[3] + '</span>' + img(m[0], m[4], m === MENU[key][0] ? false : true) + '<div><h3>' + m[1] + '</h3><p>' + m[2] + '</p></div></article>';
    }).join('');
    document.dispatchEvent(new CustomEvent('menu:render'));
  }
  renderMenu('brunch');
  $$('.tab').forEach(function (t) {
    t.addEventListener('click', function () {
      $$('.tab').forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-selected', 'false'); });
      t.classList.add('on'); t.setAttribute('aria-selected', 'true'); renderMenu(t.dataset.tab);
    });
  });

  /* ---- gallery + lightbox ---- */
  var G = [
    ['arches-room', 'The arched dining room', 'space'], ['latteart', 'Latte art on a white saucer', 'coffee'], ['spread', 'A table of dishes to share', 'food'],
    ['pampas', 'Curved light above pampas grass', 'space'], ['strawcloud', 'Strawberry Cloud', 'coffee'], ['penne', 'Penne arrabbiata', 'food'],
    ['facade', 'Hazel’s glass front', 'space'], ['capp', 'A cappuccino served on a saucer', 'coffee'], ['fries2', 'Loaded fries', 'food'],
    ['window', 'The sunburst mark on the window', 'space'], ['mojito', 'A strawberry mojito', 'coffee'], ['crepe2', 'Lotus Biscoff crêpe', 'food'],
    ['hazelwall', 'HAZEL letters in teak', 'space'], ['bananacloud', 'Banana Cloud', 'coffee'], ['pasta2', 'Creamy chicken fettuccine', 'food'],
    ['arch-chair', 'A chair before the arches', 'space'], ['matcha2', 'Iced matcha', 'coffee'], ['sandwich', 'Grilled sandwich', 'food'],
    ['bakery', 'The cakery counter', 'space'], ['biscoff', 'Biscoff shake', 'coffee'], ['egg', 'Turkish style eggs', 'food'],
    ['night', 'Hazel after dark', 'space'], ['cheesecake', 'Strawberry cheesecake', 'food'], ['chocshake', 'A chocolate-drizzled shake', 'coffee']
  ];
  $('#masonry').innerHTML = G.map(function (g) {
    var s = SZ[g[0]];
    return '<button type="button" data-cat="' + g[2] + '" data-src="img/' + g[0] + '.webp" data-alt="' + g[1] + '" aria-label="Open photo: ' + g[1] + '"><img src="img/' + g[0] + '.webp" alt="' + g[1] + '" width="' + s[0] + '" height="' + s[1] + '" loading="lazy" decoding="async"></button>';
  }).join('');
  $$('.gf').forEach(function (f) {
    f.addEventListener('click', function () {
      $$('.gf').forEach(function (x) { x.classList.remove('on'); }); f.classList.add('on');
      var c = f.dataset.cat;
      $$('#masonry button').forEach(function (b) { b.hidden = !(c === 'all' || b.dataset.cat === c); });
      document.dispatchEvent(new CustomEvent('gallery:filter'));
    });
  });

  /* ---- instagram strip: two rows moving in opposite directions (CSS only) ---- */
  function strip(id, list) {
    var html = list.map(function (n) { var s = SZ[n]; return '<img src="img/' + n + '.webp" alt="" width="' + s[0] + '" height="' + s[1] + '" loading="lazy" decoding="async">'; }).join('');
    $('#' + id).innerHTML = html + html;
  }
  strip('igA', ['latte2', 'penne', 'strawshake', 'arch-sq', 'fries', 'iced', 'turkish', 'arch3', 'crepe', 'matcha1']);
  strip('igB', ['sandwich2', 'capp', 'arches2', 'pasta2', 'mojito', 'pampas', 'cake', 'window2', 'biscoff', 'spread']);

  var lb = $('#lb'), lbImg = $('#lbImg');
  $('#masonry').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    lbImg.src = b.dataset.src; lbImg.alt = b.dataset.alt;
    if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
  });
  lb.addEventListener('click', function (e) { if (e.target !== lbImg) lb.close(); });
  $('.lb-x').addEventListener('click', function () { lb.close(); });

  /* ---- header + mobile nav ---- */
  var hdr = $('#hdr'), burger = $('#burger'), nav = $('#nav');
  function solid() { hdr.classList.toggle('solid', window.scrollY > 60); }
  window.addEventListener('scroll', solid, { passive: true }); solid();
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', open);
  });
  $$('.nav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }); });

  /* ---- live "open now" (Colombo time): Mon-Sat 7:30-20:30, Sun 9:00-19:30 (from the Instagram bio) ---- */
  (function () {
    var H = { 0: [540, 1170], 1: [450, 1230], 2: [450, 1230], 3: [450, 1230], 4: [450, 1230], 5: [450, 1230], 6: [450, 1230] };
    function fmt(m) { var h = Math.floor(m / 60), mm = m % 60, ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return h + ':' + (mm < 10 ? '0' : '') + mm + ' ' + ap; }
    function now() {
      var p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
      var o = {}; p.forEach(function (x) { o[x.type] = x.value; });
      return { d: { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[o.weekday], m: ((+o.hour) % 24) * 60 + (+o.minute) };
    }
    function paint() {
      var t = now(), h = H[t.d], open = t.m >= h[0] && t.m < h[1], msg;
      if (open) msg = 'Open now · until ' + fmt(h[1]);
      else if (t.m < h[0]) msg = 'Closed · opens ' + fmt(h[0]);
      else msg = 'Closed · opens tomorrow ' + fmt(H[(t.d + 1) % 7][0]);
      $$('#openNow,#openNow2').forEach(function (el) { el.dataset.s = open ? 'open' : 'closed'; el.lastElementChild.textContent = msg; });
      $$('#hours li').forEach(function (li) { li.classList.toggle('today', +li.dataset.d === t.d); });
    }
    paint(); setInterval(paint, 60000);
  })();

  /* ---- reels: three of the café's own videos; loads only near the screen, pauses off screen, sound is opt-in ---- */
  var REELS = [
    { src: 'reels/r1.mp4', poster: 'reels/r1-poster.webp', chips: ['Peach Espresso Tonic', 'Strawberry Cloud', 'Banana Cloud', 'Pineapple Americano', 'Lychee Cream'], label: 'Reel showing the new signature sips' },
    { src: 'reels/r2.mp4', poster: 'reels/r2-poster.webp', chips: ['Monster cupcakes', 'Spooky sips', 'Haunted arches'], label: 'Halloween week reel with monster cupcakes' },
    { src: 'reels/r3.mp4', poster: 'reels/r3-poster.webp', chips: ['Nutella Shake', 'Passion Mojito', 'Creamy Chicken Fettuccine', 'French Toast', 'Strawberry Cheesecake'], label: 'Café date picks reel' }
  ];
  var vid = $('#pourVid'), frame = $('.pour-frame'), snd = $('#soundBtn'), pbtn = $('#pourPlay'), chipsEl = $('#reelChips');
  function chips(i) { chipsEl.innerHTML = REELS[i].chips.map(function (c) { return '<li>' + c + '</li>'; }).join(''); }
  chips(0);
  if (vid) {
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, wanted = !reduce, ready = false, cur = 0, vis = false;
    function load() { if (!ready) { vid.src = REELS[cur].src; ready = true; } }
    function play() { load(); var p = vid.play(); if (p && p.catch) p.catch(function () {}); }
    vid.addEventListener('playing', function () { frame.classList.add('playing'); });
    vid.addEventListener('pause', function () { if (!vid.ended) frame.classList.remove('playing'); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { vis = e.isIntersecting; if (vis) { load(); if (wanted) play(); } else vid.pause(); });
      }, { rootMargin: '200px', threshold: .35 }).observe(frame);
    }
    pbtn.addEventListener('click', function () { wanted = true; play(); });
    vid.addEventListener('click', function () { if (vid.paused) { wanted = true; play(); } else { wanted = false; vid.pause(); } });
    snd.addEventListener('click', function () {
      var on = snd.getAttribute('aria-pressed') !== 'true';
      snd.setAttribute('aria-pressed', on); vid.muted = !on; snd.lastElementChild.textContent = on ? 'Sound on' : 'Sound off';
      if (on) { wanted = true; play(); }
    });
    $$('.rt').forEach(function (t) {
      t.addEventListener('click', function () {
        var i = +t.dataset.i; if (i === cur && ready) return;
        $$('.rt').forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-selected', 'false'); });
        t.classList.add('on'); t.setAttribute('aria-selected', 'true');
        cur = i; vid.pause(); frame.classList.remove('playing'); vid.poster = REELS[i].poster; vid.setAttribute('aria-label', REELS[i].label);
        vid.src = REELS[i].src; ready = true; chips(i); wanted = true; play();
      });
    });
  }

  /* ---- mobile quick-action dock appears after the hero ---- */
  var dock = $('.dock');
  if (dock) window.addEventListener('scroll', function () { dock.classList.toggle('show', window.scrollY > innerHeight * .8); }, { passive: true });
})();
