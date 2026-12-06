/* Nature ou fonction ? — la phrase arc-en-ciel et les exercices. Sans dépendance, marche en double-cliquant index.html. */
(function () {
  "use strict";
  const $ = (s, el) => (el || document).querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const melange = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const fam = (k) => (CATS[k] ? CATS[k].fam : "fct");
  const etiquette = (k) => `<span class="et ${fam(k) === "fct" ? "fct" : "nat"}" data-fam="${fam(k)}">${esc(CATS[k].l)}</span>`;

  /* ---------- progression gardée dans le navigateur ---------- */
  const CLE = "fr2e-nature-fonction";
  let memo;
  try { memo = JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { memo = {}; }
  memo.best = memo.best || {}; memo.err = memo.err || {};
  const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(memo)); } catch (e) { /* navigation privée : tant pis */ } };

  function majModes() {
    document.querySelectorAll("[data-score]").forEach((el) => {
      const b = memo.best[el.dataset.score];
      el.textContent = b ? `Meilleur score : ${b}` : "";
    });
    const n = Object.keys(memo.err).filter((k) => trouverEtape(k)).length;
    const bouton = $('[data-mode="erreurs"]');
    bouton.hidden = n === 0;
    $("[data-nb-erreurs]").textContent = `${n} question${n > 1 ? "s" : ""} ratée${n > 1 ? "s" : ""} à refaire jusqu’à ce qu’elles soient justes`;
  }

  /* ---------- la phrase arc-en-ciel ---------- */
  const arc = $("#arc"), phraseEl = $("#arc-phrase"), info = $("#arc-info"), choixEl = $("#arc-choix");
  if (arc) {
  let arcN = 0;
  function dessinerArc() {
    choixEl.innerHTML = ARC.map((a, i) => `<button type="button" data-i="${i}" class="${i === arcN ? "on" : ""}">${esc(a.titre)}</button>`).join("");
    phraseEl.innerHTML = ARC[arcN].mots.map(([m, k], i) => k
      ? `<button type="button" class="mot" data-fam="${fam(k)}" data-i="${i}">${esc(m)}</button>`
      : `<span class="ponct">${esc(m)}</span>`).join("");
    info.innerHTML = arc.classList.contains("cache")
      ? "Couleurs cachées : devine la nature de chaque mot, puis touche-le pour vérifier."
      : "Touche un mot : sa nature et le truc pour la reconnaître s’affichent ici.";
  }
  choixEl.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; arcN = +b.dataset.i; dessinerArc(); });
  phraseEl.addEventListener("click", (e) => {
    const b = e.target.closest(".mot"); if (!b) return;
    phraseEl.querySelectorAll(".mot.on").forEach((x) => x.classList.remove("on"));
    b.classList.add("on", "vu");
    const [m, k, p] = ARC[arcN].mots[+b.dataset.i];
    info.innerHTML = `<b>${esc(m)}</b> → ${etiquette(k)}<br>${esc(p || CATS[k].truc)}`;
  });
  $("#arc-cache").addEventListener("click", (e) => {
    const on = arc.classList.toggle("cache");
    e.currentTarget.setAttribute("aria-pressed", on);
    e.currentTarget.textContent = on ? "🎨 Remettre les couleurs" : "🙈 Je me teste : cacher les couleurs";
    dessinerArc();
  });
  dessinerArc();
  }

  /* ---------- les exercices ---------- */
  const MODES = {
    mots: { titre: "Nature d’un mot", n: 10 },
    groupes: { titre: "Nature d’un groupe", n: 10 },
    fonctions: { titre: "Fonction", n: 12 },
    blanc: { titre: "Contrôle blanc", n: 10 },
    erreurs: { titre: "Mes erreurs", n: 15 }
  };
  const PARID = {};
  MOTS.forEach((m) => (PARID[m.id] = m)); GROUPES.forEach((g) => (PARID[g.id] = g));

  /* une étape = { t: "m" | "n" | "f", it: l'exercice } ; sa clé : "m:m3", "n:g11", "f:g11" */
  const cleEtape = (s) => `${s.t}:${s.it.id}`;
  function trouverEtape(cle) {
    const [t, id] = cle.split(":"); const it = PARID[id];
    if (!it) return null;
    if (t === "m" && it.r) return { t, it };
    if (t === "n" && it.n) return { t, it };
    if (t === "f" && it.f) return { t, it };
    return null;
  }
  function construireSerie(mode) {
    const n = MODES[mode].n;
    if (mode === "mots") return melange(MOTS).slice(0, n).map((it) => ({ t: "m", it }));
    if (mode === "groupes") return melange(GROUPES.filter((g) => g.n)).slice(0, n).map((it) => ({ t: "n", it }));
    if (mode === "fonctions") return melange(GROUPES.filter((g) => g.f)).slice(0, n).map((it) => ({ t: "f", it }));
    if (mode === "blanc") {
      /* un peu de tout : au moins une fois chaque fonction de la phrase, puis du hasard */
      const avec = GROUPES.filter((g) => g.n && g.f);
      const pris = [], vus = new Set();
      melange(avec).forEach((g) => { if (!vus.has(g.f)) { vus.add(g.f); pris.push(g); } });
      melange(avec).forEach((g) => { if (pris.length < n && !pris.includes(g)) pris.push(g); });
      return melange(pris.slice(0, n)).flatMap((it) => [{ t: "n", it, etape: "1/2 · sa nature" }, { t: "f", it, etape: "2/2 · sa fonction" }]);
    }
    return melange(Object.keys(memo.err).map(trouverEtape).filter(Boolean)).slice(0, n);
  }

  function options(s) {
    const bon = s.t === "m" ? s.it.r : s.t === "n" ? s.it.n : s.it.f;
    let faux = s.t === "n" ? s.it.dn : s.t === "f" ? s.it.df : null;
    if (!faux) faux = (s.t === "m" ? VOISINS_MOT[bon] : s.t === "n" ? (VOISINS_GROUPE[bon] || VOISINS_MOT[bon]) : VOISINS_FONCTION[bon]) || [];
    const liste = [bon, ...faux.filter((k) => k !== bon && CATS[k])].slice(0, 4);
    return { bon, liste: melange(liste) };
  }

  function phraseHTML(s) {
    const t = s.it.t;
    if (s.t === "m") {
      const m = t.match(/^(.*)\[\[(.+?)\]\](.*)$/);
      return `${esc(m[1])}<span class="cible">${esc(m[2])}</span>${esc(m[3])}`;
    }
    const m = t.match(/^(.*)\[(.+?)\](.*)$/);
    return `${esc(m[1])}<span class="cr">[</span><span class="cible">${esc(m[2])}</span><span class="cr">]</span>${esc(m[3])}`;
  }

  const quiz = $("#quiz"), corps = $("#qz-corps");
  let Q = null;

  function ouvrir(mode) {
    const serie = construireSerie(mode);
    if (!serie.length) return;
    Q = { mode, serie, i: 0, pts: 0, rates: [], fait: false };
    $("#qz-titre").textContent = MODES[mode].titre;
    quiz.hidden = false; document.body.style.overflow = "hidden";
    question();
  }
  function fermer() { quiz.hidden = true; document.body.style.overflow = ""; Q = null; majModes(); }

  function question() {
    const s = Q.serie[Q.i]; Q.fait = false;
    const { bon, liste } = options(s); Q.bon = bon; Q.liste = liste;
    $("#qz-prog").textContent = `${Q.i + 1} / ${Q.serie.length}`;
    $("#qz-barre").style.width = `${(Q.i / Q.serie.length) * 100}%`;
    const quoi = s.t === "f" ? "fonction" : "nature";
    const de = s.t === "m" ? "du mot surligné" : "du groupe entre crochets";
    corps.innerHTML = `
      ${s.etape ? `<span class="etapeqz">${esc(s.etape)}</span>` : ""}
      <h3 class="consigne" tabindex="-1">Quelle est la <span class="quoi">${quoi}</span> ${de} ?</h3>
      <p class="phrase">${phraseHTML(s)}</p>
      <div class="choix">${liste.map((k, i) => `<button type="button" data-k="${k}" data-fam="${fam(k)}"><span class="pt" data-fam="${fam(k)}"></span>${esc(CATS[k].l)}<span class="k">${i + 1}</span></button>`).join("")}</div>
      <div id="qz-retour"></div>`;
    $(".consigne", corps).focus({ preventScroll: true });
    quiz.scrollTop = 0;
  }

  function repondre(k) {
    if (!Q || Q.fait) return;
    Q.fait = true;
    const s = Q.serie[Q.i], bon = Q.bon, juste = k === bon;
    const cle = cleEtape(s);
    if (juste) { Q.pts++; delete memo.err[cle]; } else { memo.err[cle] = (memo.err[cle] || 0) + 1; Q.rates.push(bon); }
    garder();
    corps.querySelectorAll(".choix button").forEach((b) => {
      b.disabled = true;
      if (b.dataset.k === bon) b.classList.add("bon");
      else if (b.dataset.k === k) b.classList.add("faux");
    });
    const pourquoi = s.t === "m" ? s.it.p : s.t === "n" ? s.it.pn : s.it.pf;
    const pg = !juste && PIEGES[[bon, k].sort().join("|")];
    const derniere = Q.i === Q.serie.length - 1;
    $("#qz-retour").innerHTML = `
      <div class="retour ${juste ? "ok" : "ko"}">
        <span class="v">${juste ? "Oui !" : "Pas tout à fait."} C’est ${etiquette(bon)}</span>
        ${pourquoi ? `<p>${esc(pourquoi)}</p>` : ""}
        ${pg ? `<p class="pg">${esc(pg)}</p>` : ""}
        <p class="tr">${esc(CATS[bon].truc)}</p>
        ${juste ? "" : `<p><a href="#${CATS[bon].carte}" data-revoir="${CATS[bon].carte}">Revoir la fiche →</a></p>`}
      </div>
      <div class="suite"><button class="btn" type="button" id="qz-suite">${derniere ? "Voir mon score" : "Question suivante →"}</button></div>`;
    $("#qz-retour").scrollIntoView({ block: "nearest", behavior: "smooth" });
    $("#qz-suite").focus({ preventScroll: true });
  }

  function suite() {
    if (!Q || !Q.fait) return;
    if (Q.i < Q.serie.length - 1) { Q.i++; question(); return; }
    finir();
  }

  function finir() {
    const tot = Q.serie.length, pts = Q.pts;
    $("#qz-barre").style.width = "100%"; $("#qz-prog").textContent = "Terminé";
    if (Q.mode !== "erreurs") {
      const avant = memo.best[Q.mode]; const [a] = avant ? avant.split("/").map(Number) : [-1];
      if (pts > a) memo.best[Q.mode] = `${pts}/${tot}`;
      garder();
    }
    const r = pts / tot;
    const msg = r >= 0.9 ? "Prête pour le contrôle !" : r >= 0.7 ? "Bien joué ! Revois juste les trucs ci-dessous." : "Relis les tuiles « 10 minutes », puis recommence : ça va venir.";
    const rates = [...new Set(Q.rates)];
    const resteErr = Object.keys(memo.err).filter((k) => trouverEtape(k)).length;
    corps.innerHTML = `
      <div class="fin-score"><b>${pts} / ${tot}</b><span>${esc(msg)}</span></div>
      ${rates.length ? `<h3 class="consigne">À revoir</h3><div class="revoir">${rates.map((k) => `<div class="rv" data-fam="${fam(k)}"${fam(k) === "fct" ? ' style="--c:var(--encre)"' : ""}><b>${esc(CATS[k].l)}</b>${esc(CATS[k].truc)} <a href="#${CATS[k].carte}" data-revoir="${CATS[k].carte}">fiche →</a></div>`).join("")}</div>` : ""}
      <div class="btns" style="justify-content:center">
        <button class="btn" type="button" data-relancer="${Q.mode === "erreurs" ? "erreurs" : Q.mode}">${Q.mode === "erreurs" ? "Encore mes erreurs" : "Une autre série"}</button>
        ${resteErr && Q.mode !== "erreurs" ? `<button class="btn jaune" type="button" data-relancer="erreurs">Refaire mes erreurs (${resteErr})</button>` : ""}
        <button class="btn ghost" type="button" data-fermer>Fermer</button>
      </div>`;
    $(".fin-score", corps).scrollIntoView({ block: "nearest" });
  }

  function revoir(id) {
    fermer();
    const el = document.getElementById(id);
    if (!el) return;
    if (el.tagName === "DETAILS") el.open = true;
    if (el.classList.contains("flip")) { el.classList.add("retourne"); el.setAttribute("aria-pressed", "true"); }
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  document.querySelectorAll(".mode").forEach((b) => b.addEventListener("click", () => { if (b.dataset.mode !== "chrono") ouvrir(b.dataset.mode); }));
  document.querySelectorAll("[data-ouvrir]").forEach((b) => b.addEventListener("click", () => ouvrir(b.dataset.ouvrir)));
  $("#qz-fermer").addEventListener("click", fermer);
  quiz.addEventListener("click", (e) => {
    if (e.target === quiz) return fermer();
    const c = e.target.closest(".choix button"); if (c) return repondre(c.dataset.k);
    if (e.target.closest("#qz-suite")) return suite();
    const r = e.target.closest("[data-relancer]"); if (r) return ouvrir(r.dataset.relancer);
    if (e.target.closest("[data-fermer]")) return fermer();
    const v = e.target.closest("[data-revoir]"); if (v) { e.preventDefault(); return revoir(v.dataset.revoir); }
  });
  document.addEventListener("keydown", (e) => {
    if (!Q || quiz.hidden) return;
    if (e.key === "Escape") return fermer();
    if (!Q.fait && /^[1-4]$/.test(e.key)) { const k = Q.liste[+e.key - 1]; if (k) repondre(k); }
    else if (Q.fait && (e.key === "Enter" || e.key === " ") && document.activeElement && document.activeElement.id !== "qz-suite") { e.preventDefault(); suite(); }
  });
  /* un lien vers une fiche fermée l'ouvre */
  window.addEventListener("hashchange", () => { const el = document.getElementById(location.hash.slice(1)); if (el && el.tagName === "DETAILS") el.open = true; });

  majModes();
  window.NF = { esc, fam, etiquette, melange, memo, garder, majModes, fermer, ouvrir };
  /* pour les essais automatiques */
  function essaiTout(t) { /* toutes les questions d'un type, dans l'ordre (essais automatiques) */
    const serie = t === "m" ? MOTS.map((it) => ({ t, it })) : GROUPES.filter((g) => g[t]).map((it) => ({ t, it }));
    Q = { mode: "erreurs", serie, i: 0, pts: 0, rates: [], fait: false };
    quiz.hidden = false; question();
  }
  window.__NF = { ouvrir, repondre, suite, fermer, etat: () => Q, options, construireSerie, essaiTout };
})();
