/* mycat-plus.js : retouches côté navigateur de l'interface myCAT (GWT 2.5 + GXT), sans recompiler.
   Liste des documents (largeur réglable, lignes lisibles, clavier), barre de liens du haut, recalcul
   automatique des tailles, barre d'état, réglages mémorisés, indicateur d'attente.
   Tout est repéré par la structure du DOM, jamais par les identifiants x-auto-NN ni par les textes
   traduits. Si quelque chose ne colle pas, chaque bloc se tait et l'interface d'origine reste. */
(function () {
  // Internet Explorer 11 (compatibilité IE) : pas de closest(), de remove(), ni de new Event().
  var EP = window.Element && Element.prototype;
  if (EP && !EP.matches) EP.matches = EP.msMatchesSelector || EP.webkitMatchesSelector;
  if (EP && !EP.closest) EP.closest = function (sel) {
    var el = this;
    while (el && el.nodeType === 1) { if (el.matches(sel)) return el; el = el.parentElement || el.parentNode; }
    return null;
  };
  function removeNode(n) { if (n && n.parentNode) n.parentNode.removeChild(n); }
  function fire(el, type, mouse) {
    var ev;
    try { ev = mouse ? new MouseEvent(type, { bubbles: true, cancelable: true, view: window, button: 0 }) : new Event(type, { bubbles: true }); }
    catch (e) {
      ev = document.createEvent(mouse ? 'MouseEvents' : 'HTMLEvents');
      if (mouse) ev.initMouseEvent(type, true, true, window, 1, 0, 0, 0, 0, false, false, false, false, 0, null);
      else ev.initEvent(type, true, true);
    }
    el.dispatchEvent(ev);
  }
  var VERSION = '5.0.0'; // version de la livraison myCAT, affichée à droite des onglets
  var APP = (location.pathname.split('/')[1] || 'mycat').toLowerCase();
  var KEY = 'mycat.' + APP + '.listWidth', MIN = 180, MAX = 1200, COL_MIN = 260;
  function pref(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  // Débogage : #mcoff=keys,resize,cols,fit,prefs,busy,tabs,status,list (ou localStorage mycat.off) désactive des
  // blocs ; #mcdebug trace les erreurs. Jamais la query string : GWT la lit (file, QDfile) et se trompe si elle est pleine.
  var DEBUG = /mcdebug/.test(location.hash);
  var OFF = (function () { var m = location.hash.match(/mcoff=([a-z,]+)/); return (m ? m[1] : (pref('mycat.off') || '')).split(',').filter(Boolean); })();
  function off(name) { return OFF.indexOf(name) >= 0; }

  function listWidth(v) { if (v === undefined) return parseInt(pref(KEY), 10) || 0; pref(KEY, v); }

  // Le bloc liste : le panneau GXT qui contient l'arbre GWT des documents (repérage structurel,
  // l'en-tête « Hit List » est traduit selon la langue).
  function findList() {
    var tree = document.querySelector('.gwt-Tree');
    var panel = tree && tree.closest('.x-panel');
    if (!panel || !panel.offsetParent) return null;
    var td = panel.closest('td');
    if (!td) return null;
    var scroll = tree.parentElement;
    while (scroll && scroll !== panel && !/overflow/.test(scroll.getAttribute('style') || '')) scroll = scroll.parentElement;
    var row = td.parentElement;
    return { panel: panel, td: td, scroll: scroll, box: scroll || panel, areas: row ? row.querySelectorAll('textarea.gwt-Textarea') : [] };
  }

  // Marque les barres de boutons au-dessus des textes : le CSS les fait passer à la ligne si la colonne est étroite.
  function markBars(L) {
    if (!L.areas.length) return;
    var t = L.areas[0].closest('table'); if (!t) return;
    // Sans :scope (inconnu d'IE 11) : tables posées dans les cellules de la première ligne de t.
    var tb = t.tBodies[0], tr = tb && tb.rows[0];
    if (!tr) return;
    [].forEach.call(tr.cells, function (td) {
      [].forEach.call(td.children, function (b) { if (b.tagName === 'TABLE') b.classList.add('mc-bar'); });
    });
  }
  function capFor(L) {
    return document.documentElement.clientWidth - L.panel.getBoundingClientRect().left - L.areas.length * (COL_MIN + 30) - 12;
  }

  // Lignes de la liste : dossier en gris, nom du fichier lisible. GWT ouvre le document d'après le title
  // (chemin complet), qu'on ne touche pas. Si GWT réécrit le texte d'un item, on le redécore.
  function esc(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function decorate() {
    [].forEach.call(document.querySelectorAll('.gwt-Tree .gwt-TreeItem'), function (it) {
      var mc = it.getAttribute('data-mc');
      if (mc === '0' || (mc === '1' && it.querySelector('.mc-name'))) return;
      var full = (it.textContent || '').trim();
      if (!full || it.children.length) { it.setAttribute('data-mc', '0'); return; }
      var slash = full.lastIndexOf('/'), dir = slash >= 0 ? full.slice(0, slash + 1) : '', name = full.slice(slash + 1);
      it.innerHTML = (dir ? '<span class="mc-dir">' + esc(dir) + '</span>' : '') + '<span class="mc-name">' + esc(name) + '</span>';
      it.setAttribute('data-mc', '1');
    });
  }

  // Onglets du haut : une TabSet SmartClient utilisée comme barre de liens (URL et MODE lus dans la config GUI),
  // posée en absolu avec des largeurs trop courtes. On met notre barre de liens devant et on cache l'originale.
  function tabsBar() {
    var ts = window.isc_TabSet_0, wrap = document.getElementById('isc_TabSet_0_wrapper');
    if (!ts || !wrap || !ts.tabs || wrap.querySelector('.mc-tabs')) return;
    var bar = document.createElement('div'); bar.className = 'mc-tabs';
    var here = location.pathname.replace(/\/+$/, '');
    ts.tabs.forEach(function (t) {
      if (!t.URL) return; // faux onglet « Select Tab : »
      var a = document.createElement('a'), path = '';
      try { path = new URL(t.URL, location.href).pathname.replace(/\/+$/, ''); } catch (e) {}
      a.className = 'mc-tab'; a.href = t.URL; a.target = t.MODE || '_blank';
      a.textContent = (t.title || '').trim();
      if (path && (here === path || here.indexOf(path + '/') === 0)) a.classList.add('on');
      bar.appendChild(a);
    });
    if (!bar.children.length) return;
    var v = document.createElement('span'); v.className = 'mc-version'; v.textContent = 'myCAT ' + VERSION; bar.appendChild(v);
    var orig = wrap.firstElementChild;
    wrap.insertBefore(bar, orig);
    if (orig) orig.classList.add('mc-off');
  }

  // Bouton « Resize » de GWT : il recalcule les tailles à la fenêtre, GWT ne le fait pas seul et part sur des
  // hauteurs fixes. On le clique nous-mêmes au chargement et à chaque changement de taille, et on le cache.
  // Libellés réels des fichiers initclient_XX.properties (en, fr avec sa coquille, es, ru = Resize, ar).
  var RESIZE_LABELS = ['resize', 'redimentionner', 'redimensionner', 'redimensionar', '\u0645\u0648\u0627\u0626\u0645\u0629'];
  function resizeButton() {
    var bs = document.querySelectorAll('button.x-btn-text');
    for (var i = 0; i < bs.length; i++) {
      if (RESIZE_LABELS.indexOf((bs[i].textContent || '').trim().toLowerCase()) >= 0) return bs[i];
    }
    return null;
  }
  // Taille comparée comme GWT la lit (clientWidth/Height, sans les barres de défilement), à chaque passage et
  // toutes les secondes : la barre latérale du navigateur ou le zoom changent la fenêtre sans toujours un
  // événement resize exploitable. Tolérance de 20 px pour ne pas boucler sur l'apparition d'une barre de défilement.
  // Son Resize recharge aussi le document ouvert (reselectDocument) : d'où la tolérance, pour ne pas le déclencher
  // pour une barre de défilement. Tant que le clic est en attente, apply() ne touche pas aux largeurs.
  var lastW = 0, lastH = 0, rsTimer = null, resizing = false;
  function autoResize() {
    var b = resizeButton(); if (!b) return;
    var t = b.closest('table'); if (t && t.querySelectorAll('button').length === 1) t.classList.add('mc-hidden');
    var w = document.documentElement.clientWidth, h = document.documentElement.clientHeight;
    if (Math.abs(w - lastW) < 20 && Math.abs(h - lastH) < 20) return;
    lastW = w; lastH = h;
    clearTimeout(rsTimer); resizing = true;
    rsTimer = setTimeout(function () { try { b.click(); } catch (e) {} resizing = false; refresh(); }, 400);
  }
  // Largeur des panneaux GWT. Son resizeAll() (MainEntryPoint) prend utilWidth = fenêtre - 50, puis adaptSize()
  // met le panneau principal, l'en-tête et la barre d'état au max de cette valeur et de la largeur réelle du
  // contenu (liste + textes). Résultat : 20 px de trop au chargement (contenu naturel), 50 px de bande blanche
  // après un Resize, ou un panneau gonflé par nos textes élargis. On refait adaptSize() avec la vraie largeur :
  // tout élément qui a la largeur du panneau (à 4 px près) passe à clientWidth, ou à la place
  // que prennent vraiment les textes si elle est plus grande (petite fenêtre : minimum de GWT, on laisse défiler).
  // Seulement les largeurs en px (parseInt('100%') donnerait 100). Appelé avant et après apply(), qui fixe les textes.
  function fitWidth() {
    var de = document.documentElement, vw = de.clientWidth;
    var mp = document.querySelector('table.mainPage'), xp = mp && mp.querySelector('.x-panel');
    if (xp && /^\d+px$/.test(xp.style.width)) {
      var ref = parseInt(xp.style.width, 10), tas = document.querySelectorAll('textarea.gwt-Textarea'), need = 0;
      var measure = function () { need = 0; [].forEach.call(tas, function (a) { need = Math.max(need, Math.ceil(a.getBoundingClientRect().right) + 12); }); };
      measure();
      // Avant toute recherche, apply() n'a pas encore fixé les textes : leur largeur naturelle (cols de GWT plus
      // notre marge intérieure) dépasse d'une vingtaine de px, on les réduit d'autant.
      if (need > vw && need - vw <= 60 && tas.length && !document.querySelector('.gwt-Tree')) {
        var d = Math.ceil((need - vw) / tas.length);
        [].forEach.call(tas, function (a) { a.style.width = (a.getBoundingClientRect().width - d) + 'px'; });
        measure();
      }
      var target = Math.max(vw, need);
      // Dans tout le document : la barre d'état (table.statusPanel) est hors de table.mainPage et sinon rognée à droite.
      if (ref !== target) [].forEach.call(document.querySelectorAll('[style*="width"]'), function (el) {
        if (!/^\d+px$/.test(el.style.width)) return;
        var cur = parseInt(el.style.width, 10);
        if (Math.abs(cur - ref) <= 4 && el.getBoundingClientRect().width > vw / 2) el.style.width = (target - (ref - cur)) + 'px';
      });
      // Dans la barre d'état, le message a une largeur fixe (panneau moins la cellule Feedback) qui force la table.
      var sp = document.querySelector('table.statusPanel'), msg = sp && sp.querySelector('[class^="gwt-TA-"]');
      if (msg && /^\d+px$/.test(msg.style.width)) {
        var mw = target - 2 - Math.round(sp.getBoundingClientRect().width - msg.getBoundingClientRect().width);
        if (mw > 100 && msg.style.width !== mw + 'px') msg.style.width = mw + 'px';
      }
      if (DEBUG && ref !== target) console.warn('mycat-plus fitWidth', ref, '->', target, 'vw', vw, 'need', need);
    }
  }

  // Barre d'état : le chemin serveur du texte (C:/MYCAT/corpus/txt/EN/a¦b¦doc.txt) devient le nom du document (a/b/doc).
  var selfEdits = 0;
  function statusEl() { return document.querySelector('.gwt-TA-info, [class^="gwt-TA-"]'); }
  function statusText() { var e = statusEl(); return e ? (e.textContent || '').trim() : ''; }
  function tidyStatus() {
    [].forEach.call(document.querySelectorAll('[class^="gwt-TA-"]'), function (el) {
      if (el.children.length) return;
      var m = (el.textContent || '').match(/^(.*?:\s*)([A-Za-z]:[\/\\].*?)\s*$/);
      if (!m) return;
      var name = m[2].replace(/\\/g, '/').split('/').pop().replace(/\u00a6/g, '/').replace(/\.txt$/i, '');
      selfEdits++;
      el.textContent = m[1] + name;
    });
  }

  // Clavier dans la liste : flèches haut et bas pour passer au document précédent ou suivant.
  // GWT donne le focus au texte à chaque chargement et on le lui laisse : lui reprendre le focus laissait la
  // textarea sans focus au milieu de sa séquence value, focus(), scrollTop, setSelectionRange() ; un focus()
  // sur une textarea sans focus défile jusqu'au caret (fin du texte) et le passage trouvé sortait de l'écran ;
  // de plus Chrome ne peint pas la sélection d'une textarea sans focus (plus de jaune). Les flèches sont donc
  // prises au niveau du document tant que le dernier geste de l'utilisateur est dans la liste (clic ou flèche).
  // Un clic ailleurs, Tab ou Échap rendent les flèches au texte.
  var listFocus = false, currentBox = null;
  document.addEventListener('mousedown', function (e) { listFocus = !!(currentBox && currentBox.contains(e.target)); }, true);
  document.addEventListener('keydown', function (e) {
    if (!listFocus || !currentBox) return;
    // IE 11 nomme les touches Down, Up et Esc ; keyCode en dernier recours.
    var k = { Down: 'ArrowDown', Up: 'ArrowUp', Esc: 'Escape' }[e.key] || e.key
      || { 9: 'Tab', 27: 'Escape', 38: 'ArrowUp', 40: 'ArrowDown' }[e.keyCode];
    if (k === 'Tab' || k === 'Escape') { listFocus = false; return; }
    if (k !== 'ArrowDown' && k !== 'ArrowUp') return;
    var t = e.target, tag = t && t.tagName;
    if ((tag === 'INPUT' || tag === 'SELECT') && !currentBox.contains(t)) return;
    e.preventDefault(); e.stopPropagation();
    var items = [].slice.call(currentBox.querySelectorAll('.gwt-TreeItem[data-mc="1"]')), cur = -1;
    items.forEach(function (it, i) { if (it.classList.contains('gwt-TreeItem-selected')) cur = i; });
    var next = k === 'ArrowDown' ? Math.min(items.length - 1, cur + 1) : Math.max(0, cur - 1);
    if (!items.length || next === cur) return;
    selectItem(items[next]);
  }, true);
  function selectItem(it) {
    // GWT sélectionne sur mousedown, pas sur click : on rejoue la séquence complète.
    var target = it.querySelector('.mc-name') || it;
    ['mousedown', 'mouseup', 'click'].forEach(function (type) {
      fire(target, type, true);
    });
    try { it.scrollIntoView({ block: 'nearest' }); } catch (x) {}
  }
  function keysInList(L) { currentBox = L.box; L.box.setAttribute('data-mc-keys', '1'); }

  // Réglages mémorisés par utilisateur (navigateur) : langue source, langue cible, tri de la liste.
  // Selects reconnus par leur contenu : options à deux lettres majuscules pour les langues, deux ou trois
  // options pour le tri, le choix de langue d'interface (minuscules) est ignoré.
  function prefs() {
    var sels = [].slice.call(document.querySelectorAll('select:not([data-mc-pref])')).filter(function (s) { return s.offsetParent && s.options.length > 1; });
    if (!sels.length) return;
    var langs = sels.filter(function (s) { return [].every.call(s.options, function (o) { return /^[A-Z]{2}$/.test(o.text.trim()); }); });
    var sort = sels.filter(function (s) { return s.options.length <= 3 && langs.indexOf(s) < 0 && !/^[a-z]{2}$/.test(s.options[0].text.trim()); })[0];
    var map = { langS: langs[0], langT: langs[1], sort: sort };
    Object.keys(map).forEach(function (k) {
      var s = map[k]; if (!s) return;
      var key = 'mycat.' + APP + '.' + k;
      s.setAttribute('data-mc-pref', key);
      var v = pref(key);
      if (v !== null && s.value !== v && [].some.call(s.options, function (o) { return o.value === v; })) {
        s.value = v;
        fire(s, 'change', false);
      }
      s.addEventListener('change', function () { pref(key, s.value); });
    });
  }

  // Indicateur d'attente : barre animée en haut de page pendant une recherche ou le chargement d'un document.
  // Démarre sur l'action de l'utilisateur ; s'arrête quand le DOM montre le résultat (liste reconstruite et
  // barre d'état réécrite, ou texte du document arrivé, ou deux messages de barre d'état), ou après 30 s,
  // ou au prochain geste de l'utilisateur. Indépendant de la langue des messages.
  var busyTimer = null, busyPoll = null, busyStart = 0, busyDone = null, statusTouched = 0;
  function inProgress(t) { return /(\u2026|\.\.\.)\s*$/.test(t); }
  function realTouches() { return Math.max(0, statusTouched - selfEdits); }
  function busy(on, done) {
    var bar = document.querySelector('.mc-busy');
    if (!bar) { bar = document.createElement('div'); bar.className = 'mc-busy'; document.body.appendChild(bar); }
    clearTimeout(busyTimer); clearInterval(busyPoll);
    if (!on) { bar.classList.remove('on'); document.body.classList.remove('mc-wait'); busyDone = null; return; }
    bar.classList.add('on'); document.body.classList.add('mc-wait');
    busyStart = Date.now(); busyDone = done; statusTouched = 0; selfEdits = 0;
    busyTimer = setTimeout(function () { busy(false); }, 30000);
    // Le résultat peut arriver sans mutation ultérieure : on revérifie aussi à intervalle régulier.
    busyPoll = setInterval(function () { try { busyCheck(null); } catch (e) {} }, 200);
  }
  function busyCheck(mutations) {
    if (!busyDone) return;
    var st = statusEl();
    if (st && mutations) for (var i = 0; i < mutations.length; i++) { if (st.contains(mutations[i].target)) { statusTouched++; break; } }
    if (busyDone()) busy(false);
  }
  function listSnap() {
    var tree = document.querySelector('.gwt-Tree');
    return tree ? tree.querySelectorAll('.gwt-TreeItem').length + '|' + ((tree.querySelector('[title]') || {}).title || '') : '';
  }
  function waitSearch() {
    var before = listSnap(), st0 = statusText();
    busy(true, function () {
      var t = statusText();
      if (inProgress(t)) return false;
      return (listSnap() !== before && realTouches() >= 1) || (realTouches() >= 1 && t !== st0 && Date.now() - busyStart > 300);
    });
  }
  function waitDoc() {
    var a = document.querySelector('textarea.gwt-Textarea'), before = a ? a.value : '';
    busy(true, function () {
      var v = a ? a.value : '';
      return (v !== before && v !== '') || realTouches() >= 2;
    });
  }
  document.addEventListener('mousedown', function () { if (busyDone) busy(false); }, true);
  function busyHooks(L) {
    if (!statusEl()) return; // pas de barre d'état : pas d'indicateur (mySelfQD)
    var q = document.querySelector('input[type="text"]');
    if (q && !q.getAttribute('data-mc-busy')) {
      q.setAttribute('data-mc-busy', '1');
      q.addEventListener('keydown', function (e) { if (e.key === 'Enter' && q.value.trim()) waitSearch(); });
      var go = null, bs = document.querySelectorAll('button');
      for (var i = 0; i < bs.length; i++) { if (bs[i].compareDocumentPosition(q) & Node.DOCUMENT_POSITION_PRECEDING) { go = bs[i]; break; } }
      if (go) go.addEventListener('click', function () { if (q.value.trim()) waitSearch(); });
    }
    var box = L && L.box;
    if (box && !box.getAttribute('data-mc-busy')) {
      box.setAttribute('data-mc-busy', '1');
      // En capture : GWT sélectionne l'élément dès le mousedown, avant les écouteurs en remontée.
      box.addEventListener('mousedown', function (e) {
        var it = e.target.closest('.gwt-TreeItem');
        if (it && !it.classList.contains('gwt-TreeItem-selected')) waitDoc();
      }, true);
    }
  }
  if (DEBUG) window.mcDebug = function () { return { busyDone: !!busyDone, since: Date.now() - busyStart, snap: listSnap(), status: statusText(), touched: statusTouched, selfEdits: selfEdits, doneNow: busyDone ? busyDone() : null }; };

  // Nombre de colonnes des zones de texte : le serveur s'en sert pour calculer les lignes des passages
  // trouvés (chasse fixe). On le recalcule d'après la largeur réelle et la chasse mesurée.
  var charW = 0;
  function measureChar(a) {
    if (charW) return charW;
    var cs = getComputedStyle(a), s = document.createElement('span');
    s.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;font:' + cs.font;
    s.textContent = '0000000000';
    document.body.appendChild(s); charW = s.getBoundingClientRect().width / 10 || 8; removeNode(s);
    return charW;
  }
  function syncCols(a) {
    var cs = getComputedStyle(a), inner = a.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    var cols = Math.max(20, Math.floor(inner / measureChar(a)));
    if (a.cols !== cols) a.cols = cols;
  }

  var applying = false;
  // Calcul absolu, à partir de la largeur de la fenêtre : appliquer deux fois donne le même résultat.
  function apply(L, w) {
    if (!L || !w) return;
    w = Math.max(MIN, Math.min(w, MAX, capFor(L)));
    applying = true;
    try {
      var old = L.panel.offsetWidth, delta = w - old;
      if (delta) {
        // Le panneau et ses éléments internes qui ont la même largeur en dur.
        var els = [L.panel].concat([].slice.call(L.panel.querySelectorAll('[style*="width"]')));
        els.forEach(function (el) {
          var cur = parseInt(el.style.width, 10);
          if (cur && Math.abs(cur - old) <= 4) el.style.width = (cur + delta) + 'px';
        });
      }
      if (L.scroll && L.scroll !== L.panel && parseInt(L.scroll.style.width, 10) !== w) L.scroll.style.width = w + 'px';
      // GWT fixe la largeur du tableau de résultats : sans largeur propre, la cellule de la liste
      // recevrait une part de l'excédent (bande vide entre la liste et le texte).
      if (parseInt(L.td.style.width, 10) !== w) L.td.style.width = w + 'px';
      // Les zones de texte se partagent le reste, mesuré sur l'écran réel (la page peut être centrée).
      if (L.areas.length) {
        var n = L.areas.length, right = document.documentElement.clientWidth - 12;
        var each = Math.max(COL_MIN, Math.floor((right - L.panel.getBoundingClientRect().right - 40 * n) / n));
        var setAll = function (v) { [].forEach.call(L.areas, function (a) { if (parseInt(a.style.width, 10) !== v) a.style.width = v + 'px'; }); };
        setAll(each);
        // Deuxième passe sur la mesure réelle : les marges des cellules GWT ne se devinent pas.
        var over = L.areas[n - 1].getBoundingClientRect().right - right;
        if (over > 0) setAll(Math.max(COL_MIN, each - Math.ceil(over / n)));
        else if (over < -n) setAll(each + Math.floor(-over / n));
        if (DEBUG) console.warn('mycat-plus apply', 'w', w, 'panelRight', Math.round(L.panel.getBoundingClientRect().right), 'each', each, 'over', Math.round(over), 'lastRight', Math.round(L.areas[n - 1].getBoundingClientRect().right), 'right', right);
        if (!off('cols')) [].forEach.call(L.areas, syncCols);
      }
    } finally {
      setTimeout(function () { applying = false; }, 50);
    }
  }

  function addHandle(L) {
    if (L.td.querySelector('.mc-handle')) return;
    L.td.style.position = 'relative';
    var h = document.createElement('div');
    h.className = 'mc-handle';
    h.title = 'Glisser pour élargir ou réduire la liste';
    L.td.appendChild(h);
    h.addEventListener('mousedown', function (ev) {
      ev.preventDefault();
      var x0 = ev.clientX, w0 = L.panel.offsetWidth, last = w0, raf = null;
      document.body.classList.add('mc-dragging');
      function move(e) {
        var w = Math.max(MIN, Math.min(MAX, capFor(L), w0 + e.clientX - x0));
        if (w === last || raf) return;
        last = w;
        raf = requestAnimationFrame(function () { raf = null; apply(findList() || L, w); });
      }
      function up() {
        document.removeEventListener('mousemove', move);
        document.removeEventListener('mouseup', up);
        document.body.classList.remove('mc-dragging');
        listWidth(last);
      }
      document.addEventListener('mousemove', move);
      document.addEventListener('mouseup', up);
    });
  }

  // GWT recalcule les tailles (chargement, Resize) : on repasse derrière. Chaque bloc est isolé.
  var timer = null;
  function safe(f, a) { try { f(a); } catch (e) { if (DEBUG) console.warn('mycat-plus', f.name, e); } }
  function refresh() {
    if (applying) return;
    clearTimeout(timer);
    timer = setTimeout(function () {
      safe(decorate); if (!off('tabs')) safe(tabsBar); if (!off('resize')) safe(autoResize);
      if (!off('status')) safe(tidyStatus); if (!off('prefs')) safe(prefs);
      var L = off('list') ? null : findList();
      if (!off('busy')) safe(busyHooks, L);
      // Panneaux à la fenêtre avant de mesurer les textes (sinon le panneau centré décale tout), puis après apply().
      if (!off('fit') && !resizing) safe(fitWidth);
      if (L && !resizing) {
        safe(addHandle, L); if (!off('keys')) safe(keysInList, L); safe(markBars, L);
        safe(function () { apply(L, listWidth() || L.panel.offsetWidth); });
        if (!off('fit')) safe(fitWidth);
      }
    }, 150);
  }

  function start() {
    try {
      new MutationObserver(function (m) { try { busyCheck(m); } catch (e) {} refresh(); }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
      window.addEventListener('resize', function () { if (!off('resize')) safe(autoResize); refresh(); });
      setInterval(function () { if (!off('resize')) safe(autoResize); }, 1000);
      refresh();
    } catch (e) { /* navigateur trop ancien : on ne fait rien */ }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
