/* Nature ou fonction ? — les jeux de la version 2 : interview, tri, cartes à retourner, phrase à colorier, groupes à deviner,
   détective pas à pas, chrono 60 s, capsules vidéo. Sans dépendance. Utilise window.NF (app.js). */
(function () {
  "use strict";
  const $ = (s, el) => (el || document).querySelector(s);
  const { esc, fam, melange } = window.NF;
  const lab = (k) => CATS[k].l;
  const pause = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ---------- capsules : l'affiche manque = la capsule n'est pas encore là ---------- */
  document.querySelectorAll(".capsule").forEach((fig) => {
    const id = fig.dataset.capsule, img = new Image();
    img.onerror = () => { fig.classList.add("absente"); $("figcaption", fig).innerHTML = `<b>🎬 Capsule en préparation</b> · elle apparaîtra ici`; };
    img.src = `video/${id}.jpg`;
  });

  /* ---------- vitesse des capsules : « plus lentement » (la voix garde sa hauteur) ---------- */
  document.querySelectorAll(".capsule").forEach((fig) => {
    const v = $("video", fig); if (!v) return;
    const bar = document.createElement("div");
    bar.className = "vitesse"; bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "Vitesse de la vidéo");
    bar.innerHTML = `<span>Vitesse</span><button type="button" data-v="0.75">🐢 lente</button><button type="button" data-v="0.9">posée</button><button type="button" data-v="1" class="on">normale</button>`;
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      v.defaultPlaybackRate = v.playbackRate = +b.dataset.v;
      bar.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    });
    v.addEventListener("loadedmetadata", () => { const on = bar.querySelector(".on"); if (on) v.playbackRate = +on.dataset.v; });
    fig.appendChild(bar);
  });

  /* ---------- 1. L'interview ---------- */
  const iv = { n: 0, mode: "groupes", devine: false };
  const ivChoix = $("#iv-choix"), ivPhrase = $("#iv-phrase"), ivDial = $("#iv-dialogue");
  function ivDessiner() {
    ivChoix.innerHTML = INTERVIEWS.map((x, i) => `<button type="button" data-i="${i}" class="${i === iv.n ? "on" : ""}">${esc(x.titre)}</button>`).join("");
    const P = INTERVIEWS[iv.n];
    let h = "";
    P.groupes.forEach((g, gi) => {
      if (iv.mode === "groupes") {
        const f = g.v ? "verbe" : fam(g.n);
        h += `<button type="button" class="blk ${g.v ? "verbe" : "grp"}" data-fam="${f}" data-g="${gi}">${g.v ? "" : '<span class="cr">[</span>'}${esc(g.t)}${g.v ? "" : '<span class="cr">]</span>'}</button>`;
      } else {
        g.mots.forEach((m, mi) => { h += `<button type="button" class="blk mot" data-fam="${fam(m[1])}" data-g="${gi}" data-m="${mi}">${esc(m[0])}</button>`; });
      }
      if (g.sep) h += `<span class="ponct">${esc(g.sep)}</span>`;
      if (g.fin) h += `<span class="ponct">${esc(g.fin)}</span>`;
    });
    ivPhrase.innerHTML = h;
    ivDial.innerHTML = `<p class="iv-vide">👆 Touche ${iv.mode === "groupes" ? "un groupe" : "un mot"} pour l’interviewer.</p>`;
  }
  function bulleRep(cls, f, contenu) {
    return iv.devine
      ? `<button type="button" class="bulle r cachee ${cls}" data-fam="${f}"><span class="rv">${contenu}</span><span class="pt-int">? <small>touche pour voir</small></span></button>`
      : `<div class="bulle r ${cls}" data-fam="${f}">${contenu}</div>`;
  }
  function ivInterroger(b) {
    ivPhrase.querySelectorAll(".blk.on").forEach((x) => x.classList.remove("on"));
    b.classList.add("on");
    const g = INTERVIEWS[iv.n].groupes[+b.dataset.g];
    let nat, fct, natF, fctPoste = true;
    if (iv.mode === "groupes") {
      if (g.v) { nat = "un verbe"; natF = "verbe"; fct = esc(VERBE_FAIT); fctPoste = false; }
      else { nat = esc(lab(g.n)); natF = fam(g.n); fct = `<b>${esc(lab(g.f))}</b><br>${esc(g.fait)}`; }
    } else {
      const m = g.mots[+b.dataset.m];
      nat = esc(lab(m[1])); natF = fam(m[1]);
      fctPoste = !/^Pas de poste|Ton cours ne me donne/.test(m[2]);
      fct = esc(m[2]);
    }
    const qui = esc(iv.mode === "groupes" ? g.t : g.mots[+b.dataset.m][0]);
    ivDial.innerHTML = `
      <div class="bulle q">« ${qui} », <b>qui es-tu ?</b></div>
      ${bulleRep("nat", natF, `<span class="et nat" data-fam="${natF}">${nat}</span> C’est ma nature.`)}
      <div class="bulle q d2">Et <b>que fais-tu</b> ici ?</div>
      ${bulleRep(fctPoste ? "fct" : "sans", "fct", fct)}`;
  }
  ivChoix.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; iv.n = +b.dataset.i; ivDessiner(); });
  ivPhrase.addEventListener("click", (e) => { const b = e.target.closest(".blk"); if (b) ivInterroger(b); });
  ivDial.addEventListener("click", (e) => { const b = e.target.closest(".bulle.cachee"); if (b) b.classList.remove("cachee"); });
  $("#iv-mode").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    iv.mode = b.dataset.m; $("#iv-mode").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); ivDessiner();
  });
  $("#iv-devine").addEventListener("click", (e) => {
    iv.devine = !iv.devine; e.currentTarget.setAttribute("aria-pressed", iv.devine);
    e.currentTarget.textContent = iv.devine ? "👀 Montrer les réponses" : "🤔 Je devine d’abord"; ivDessiner();
  });
  ivDessiner();

  /* ---------- 1 bis. Tri : nature ou fonction ? ---------- */
  const tri = { pile: [], i: 0, pts: 0, n: 12, attend: false };
  const triCarte = $("#tri-carte"), triRet = $("#tri-retour");
  function triNouveau() { tri.pile = melange(TRI).slice(0, tri.n); tri.i = 0; tri.pts = 0; triMontrer(); }
  function triMontrer() {
    tri.attend = false;
    $("#tri-score").textContent = `${tri.pts} / ${tri.i}`;
    if (tri.i >= tri.pile.length) {
      triCarte.innerHTML = `<b class="tri-fin">${tri.pts} / ${tri.pile.length}</b><button type="button" class="btn petit" id="tri-encore">Rejouer</button>`;
      triRet.textContent = tri.pts === tri.pile.length ? "Parfait : tu ne mélanges plus nature et fonction !" : "Rejoue : le but, c’est le sans-faute.";
      return;
    }
    triCarte.innerHTML = `<span class="tri-mot">${esc(tri.pile[tri.i][0])}</span>`;
    triRet.textContent = "";
  }
  $("#tri").addEventListener("click", async (e) => {
    if (e.target.closest("#tri-encore")) return triNouveau();
    const b = e.target.closest(".tri-bac"); if (!b || tri.attend || tri.i >= tri.pile.length) return;
    tri.attend = true;
    const [mot, r] = tri.pile[tri.i], ok = b.dataset.r === r;
    if (ok) tri.pts++;
    triCarte.classList.add(ok ? "bien" : "mal");
    triRet.innerHTML = ok ? "✓ Oui !" : `✗ « ${esc(mot)} » répond à <b>${r === "n" ? "Qui es-tu ? C’est une nature" : "Que fais-tu ? C’est une fonction (un poste)"}</b>.`;
    await pause(ok ? 650 : 1800);
    triCarte.classList.remove("bien", "mal"); tri.i++; triMontrer();
  });
  triNouveau();

  /* ---------- 2. Cartes à retourner ---------- */
  document.querySelectorAll(".flip").forEach((c) => c.addEventListener("click", () => {
    const on = c.classList.toggle("retourne"); c.setAttribute("aria-pressed", on);
  }));

  /* ---------- 2 bis. Colorie la phrase ---------- */
  const col = { n: 0, choisi: null, err: 0, faits: 0 };
  const COUL_JEU = Object.fromEntries(PALETTE.map(([k, f, l]) => [k, { f, l }]));
  $("#col-palette").innerHTML = PALETTE.map(([k, f, l]) => `<button type="button" data-k="${k}" data-fam="${f}"><i></i>${esc(l)}</button>`).join("");
  function colDessiner() {
    const P = COLORIER[col.n]; col.err = 0; col.faits = 0;
    $("#col-phrase").innerHTML = P.map(([m, k], i) => k ? `<button type="button" class="cm" data-i="${i}">${esc(m)}<small></small></button>` : `<span class="ponct">${esc(m)}</span>`).join("");
    $("#col-retour").textContent = "";
    colScore();
  }
  const colTotal = () => COLORIER[col.n].filter((x) => x[1]).length;
  const colScore = () => { $("#col-score").textContent = `${col.faits} / ${colTotal()}${col.err ? ` · ${col.err} erreur${col.err > 1 ? "s" : ""}` : ""}`; };
  $("#col-palette").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    col.choisi = b.dataset.k; $("#col-palette").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
  });
  $("#col-phrase").addEventListener("click", (e) => {
    const b = e.target.closest(".cm"); if (!b || b.classList.contains("ok")) return;
    const ret = $("#col-retour");
    if (!col.choisi) { ret.textContent = "Choisis d’abord une couleur dans la palette 👆"; return; }
    const [m, k] = COLORIER[col.n][+b.dataset.i];
    if (k === col.choisi) {
      b.classList.add("ok"); b.dataset.fam = COUL_JEU[k].f; $("small", b).textContent = COUL_JEU[k].l; col.faits++;
      ret.textContent = col.faits === colTotal() ? (col.err ? `Phrase terminée, avec ${col.err} erreur${col.err > 1 ? "s" : ""}. Essaie la suivante !` : "Sans faute ! 🎉") : "✓";
    } else {
      col.err++; b.classList.remove("secoue"); void b.offsetWidth; b.classList.add("secoue");
      ret.innerHTML = `« ${esc(m)} » n’est pas ${["prep", "coord", "sub", "interj"].includes(col.choisi) ? "une" : "un"} ${esc(COUL_JEU[col.choisi].l)}. Indice : ${esc(AIDE_FAMILLE[k])}`;
    }
    colScore();
  });
  $("#col-autre").addEventListener("click", () => { col.n = (col.n + 1) % COLORIER.length; colDessiner(); });
  colDessiner();

  /* ---------- 3. Les groupes : deviner puis toucher ---------- */
  document.querySelectorAll(".chef.cache-rep").forEach((c) => c.addEventListener("click", () => c.classList.remove("cache-rep")));

  /* ---------- 4. Le détective pas à pas ---------- */
  const COURT = ["dans un groupe ?", "présentatif ?", "« il » fantôme ?", "sujet ?", "passif ?", "verbe « = » ?", "à / de ?", "bouge + s’enlève ?", "collé au verbe"];
  const det = { it: null, cible: 0, i: 0, err: 0, reussies: 0, faites: 0 };
  const PILE_DET = GROUPES.filter((g) => g.f && !["g19", "g22", "g32"].includes(g.id));  /* exemples où une étape se discute (relecture) */
  function detNouveau() {
    det.it = PILE_DET[Math.floor(Math.random() * PILE_DET.length)];
    det.cible = DETECTIVE.findIndex((s) => s.fct.includes(det.it.f)); det.i = 0; det.err = 0;
    const m = det.it.t.match(/^(.*)\[(.+?)\](.*)$/);
    det.g = m[2];
    $("#det-phrase").innerHTML = `${esc(m[1])}<span class="cr">[</span><span class="cible">${esc(m[2])}</span><span class="cr">]</span>${esc(m[3])}`;
    detEchelle(); detQuestion();
  }
  function detEchelle() {
    $("#det-echelle").innerHTML = COURT.map((c, i) => `<li class="${i < det.i ? "passe" : i === det.i ? "ici" : ""}${det.fini && i === det.cible ? " trouve" : ""}"><b>${i + 1}</b><span>${esc(c)}</span></li>`).join("");
  }
  const avecG = (s) => esc(s.replace(/\{g\}/g, det.g));
  function detQuestion(msg) {
    det.fini = false;
    const s = DETECTIVE[det.i], dernier = det.i === DETECTIVE.length - 1;
    $("#det-q").innerHTML = `${msg ? `<p class="det-msg ${msg.cls}">${msg.html}</p>` : ""}
      <p class="det-question"><span class="pastille">${det.i + 1}</span>${avecG(s.q)}</p>
      <div class="det-rep">${dernier ? `<button type="button" class="btn" data-r="oui">Donc… ?</button>` : `<button type="button" class="btn oui" data-r="oui">Oui</button><button type="button" class="btn ghost non" data-r="non">Non</button>`}</div>`;
    detEchelle();
  }
  function detTrouve(msg) {
    det.fini = true; det.faites++; if (!det.err) det.reussies++;
    const f = det.it.f;
    $("#det-q").innerHTML = `${msg ? `<p class="det-msg ${msg.cls}">${msg.html}</p>` : ""}
      <div class="det-verdict"><span class="et fct">${esc(lab(f))}</span><p>${esc(det.it.pf || "")}</p><p class="petit">${det.err ? `${det.err} erreur${det.err > 1 ? "s" : ""} en route : relis l’étape en rouge.` : "Enquête sans faute ! 🕵️"}</p></div>`;
    $("#det-score").textContent = `${det.reussies} sans faute / ${det.faites}`;
    detEchelle();
  }
  $("#det-q").addEventListener("click", (e) => {
    const b = e.target.closest("[data-r]"); if (!b || det.fini) return;
    const s = DETECTIVE[det.i], bon = det.i === det.cible ? "oui" : "non", juste = b.dataset.r === bon;
    if (!juste) det.err++;
    const explic = avecG(bon === "oui" ? s.oui : s.non);
    if (bon === "oui") return detTrouve({ cls: juste ? "ok" : "ko", html: (juste ? "✓ " : "✗ Si ! ") + explic });
    det.i++;
    detQuestion({ cls: juste ? "ok" : "ko", html: (juste ? "✓ " : "✗ Non ! ") + explic + (juste ? "" : " On passe à la suite.") });
  });
  $("#det-autre").addEventListener("click", detNouveau);
  detNouveau();

  /* ---------- Chrono 60 secondes ---------- */
  const quiz = $("#quiz"), corps = $("#qz-corps");
  const ch = { actif: false, pts: 0, faites: 0, fin: 0, timer: null, q: null };
  function chQuestion() {
    const r = Math.random();
    let t, bon, faux, quoi;
    if (r < 0.4) { const it = MOTS[Math.floor(Math.random() * MOTS.length)]; t = it.t.replace(/\[\[(.+?)\]\]/, "⟦$1⟧"); bon = it.r; faux = VOISINS_MOT[bon][0]; quoi = "Nature du mot"; }
    else if (r < 0.7) { const L = GROUPES.filter((g) => g.n); const it = L[Math.floor(Math.random() * L.length)]; t = it.t; bon = it.n; faux = (it.dn || VOISINS_GROUPE[bon] || VOISINS_MOT[bon])[0]; quoi = "Nature du groupe"; }
    else { const L = GROUPES.filter((g) => g.f); const it = L[Math.floor(Math.random() * L.length)]; t = it.t; bon = it.f; faux = (it.df || VOISINS_FONCTION[bon])[0]; quoi = "Fonction du groupe"; }
    const ph = esc(t).replace(/⟦(.+?)⟧/, '<span class="cible">$1</span>').replace(/\[(.+?)\]/, '<span class="cr">[</span><span class="cible">$1</span><span class="cr">]</span>');
    ch.q = { bon, ops: melange([bon, faux]) };
    corps.innerHTML = `<div class="chr-tete"><span class="chr-temps" id="chr-temps"></span><span class="chr-pts">${ch.pts} ✓</span></div>
      <p class="consigne">${quoi} ?</p><p class="phrase">${ph}</p>
      <div class="chr-choix">${ch.q.ops.map((k) => `<button type="button" class="chr" data-k="${k}" data-fam="${fam(k)}">${esc(lab(k))}</button>`).join("")}</div>`;
    chTemps();
  }
  function chTemps() {
    const reste = Math.max(0, ch.fin - Date.now());
    const el = $("#chr-temps"); if (el) el.textContent = `${Math.ceil(reste / 1000)} s`;
    $("#qz-barre").style.width = `${(reste / 60000) * 100}%`;
  }
  function chDemarrer() {
    ch.actif = true; ch.pts = 0; ch.faites = 0; ch.fin = Date.now() + 60000;
    $("#qz-titre").textContent = "Chrono 60 secondes"; $("#qz-prog").textContent = "";
    quiz.hidden = false; document.body.style.overflow = "hidden";
    clearInterval(ch.timer);
    ch.timer = setInterval(() => { if (quiz.hidden) return chArreter(); chTemps(); if (Date.now() >= ch.fin) chFinir(); }, 200);
    chQuestion();
  }
  function chArreter() { clearInterval(ch.timer); ch.actif = false; }
  function chFinir() {
    chArreter();
    const NF = window.NF, avant = parseInt(NF.memo.best.chrono, 10) || 0;
    if (ch.pts > avant) { NF.memo.best.chrono = `${ch.pts} bonne${ch.pts > 1 ? "s" : ""} réponse${ch.pts > 1 ? "s" : ""} en 1 min`; NF.garder(); }
    corps.innerHTML = `<div class="fin-score"><b>${ch.pts}</b><span>bonne${ch.pts > 1 ? "s" : ""} réponse${ch.pts > 1 ? "s" : ""} sur ${ch.faites} en 60 secondes${ch.pts > avant && avant ? " : nouveau record ! 🏆" : ""}</span></div>
      <div class="btns" style="justify-content:center"><button class="btn" type="button" id="chr-encore">Encore une minute</button><button class="btn ghost" type="button" data-fermer>Fermer</button></div>`;
    NF.majModes();
  }
  quiz.addEventListener("click", async (e) => {
    if (e.target.closest("#chr-encore")) return chDemarrer();
    const b = e.target.closest(".chr"); if (!b || !ch.actif || b.disabled) return;
    corps.querySelectorAll(".chr").forEach((x) => (x.disabled = true));
    const ok = b.dataset.k === ch.q.bon; ch.faites++;
    if (ok) ch.pts++;
    b.classList.add(ok ? "bon" : "faux");
    if (!ok) corps.querySelector(`.chr[data-k="${ch.q.bon}"]`).classList.add("bon");
    await pause(ok ? 350 : 1100);
    if (ch.actif && Date.now() < ch.fin) chQuestion();
  });
  document.addEventListener("keydown", (e) => { if (ch.actif && e.key === "Escape") { chArreter(); window.NF.fermer(); } });
  document.querySelectorAll('[data-mode="chrono"]').forEach((b) => b.addEventListener("click", chDemarrer));

  window.__JEUX = { iv, tri, col, det, ch, detNouveau, chDemarrer, chFinir };
})();
