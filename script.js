(() => {
  const D = window.ZAYA;
  const F = D.festival;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = (n) => F.currency + n.toLocaleString("tr-TR");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- temel bilgiler ---------- */
  $$("[data-f]").forEach((el) => (el.textContent = F[el.dataset.f] ?? ""));
  $$("[data-href]").forEach((el) => {
    const k = el.dataset.href;
    el.href = k === "email" ? "mailto:" + F.email : F[k] || "#";
    if (/^https?:/.test(el.getAttribute("href"))) { el.target = "_blank"; el.rel = "noopener"; }
  });
  let soonT = 0;
  document.addEventListener("click", (e) => {
    if (!e.target.closest('a[href="#"]')) return;
    e.preventDefault();
    const t = $("#soon"); t.textContent = "Yakında açılacak."; t.classList.add("is-on");
    clearTimeout(soonT); soonT = setTimeout(() => { t.classList.remove("is-on"); t.textContent = ""; }, 2200);
  });

  /* ---------- giriş manzarası: çam ağaçları ---------- */
  const ridge = [[0, 432], [90, 392], [200, 412], [320, 332], [440, 402], [560, 352], [680, 412], [800, 372], [940, 422], [1060, 382], [1200, 412]];
  const ridgeY = (x) => { for (let i = 1; i < ridge.length; i++) { const [x1, y1] = ridge[i], [x0, y0] = ridge[i - 1]; if (x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0); } return 412; };
  if ($("#pines")) $("#pines").innerHTML = Array.from({ length: 46 }, (_, k) => {
    const x = 12 + k * 26 + ((k * 37) % 11), h = 16 + ((k * 53) % 14), y = ridgeY(x) + 10 + ((k * 29) % 12);
    return `<path d="M${x} ${(y - h).toFixed(0)}L${(x + h * 0.4).toFixed(0)} ${y.toFixed(0)}H${(x - h * 0.4).toFixed(0)}Z"/>`;
  }).join("");

  /* ---------- giriş: bulanık zemin videosu öndeki videoyla aynı karede kalsın ---------- */
  const hBg = $("#heroBg"), hReel = $("#heroReel");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) [hBg, hReel].forEach((v) => { if (v) { v.removeAttribute("autoplay"); v.pause(); } });
  if (hBg && hReel) setInterval(() => {
    if (!hReel.paused && Math.abs(hBg.currentTime - hReel.currentTime) > 0.25) hBg.currentTime = hReel.currentTime;
  }, 1000);

  /* ---------- geri sayım ---------- */
  const target = new Date(F.startISO).getTime();
  const cd = Object.fromEntries($$("[data-cd]").map((el) => [el.dataset.cd, el]));
  const pad = (n) => String(n).padStart(2, "0");
  function tick() {
    let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    const d = Math.floor(s / 86400); s %= 86400;
    const h = Math.floor(s / 3600); s %= 3600;
    const m = Math.floor(s / 60); s %= 60;
    cd.d.textContent = d; cd.h.textContent = pad(h); cd.m.textContent = pad(m); cd.s.textContent = pad(s);
  }
  if (cd.d) { tick(); setInterval(tick, 1000); }

  /* ---------- şerit ---------- */
  const words = [...D.styles, F.venue, "Ölüdeniz"];
  const half = [...words, ...words].map((s) => `<span>${esc(s)}</span>`).join("");
  if ($("#ribbon")) $("#ribbon").innerHTML = half + half;

  /* ---------- festival ---------- */
  $("#stats").innerHTML = D.stats.map((s) => `<li><b data-count="${esc(s.value)}">${esc(s.value)}</b><span>${esc(s.label)}</span></li>`).join("");
  const countIO = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    countIO.unobserve(e.target);
    $$("[data-count]", e.target).forEach((el) => {
      const raw = el.dataset.count, n = parseInt(raw, 10), suffix = raw.replace(/^\d+/, "");
      if (isNaN(n)) return;
      const t0 = performance.now(), dur = 1400;
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur), v = Math.round(n * (1 - Math.pow(1 - p, 3)));
        el.textContent = v + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }), { threshold: 0.4 });
  countIO.observe($("#stats"));
  /* ---------- galeri: mozaik ---------- */
  const gal = $("#gal");
  if (gal && D.gallery) {
    gal.innerHTML = D.gallery.map((g, i) => `<figure class="mz__item${i === 0 ? " mz__item--big" : ""}"><img src="${esc(g.img)}" alt="${esc(g.label)}" loading="lazy" decoding="async"><figcaption>${esc(g.label)}</figcaption></figure>`).join("");
  }

  /* ---------- bir festival günü: fotoğraflı zaman çizelgesi ---------- */
  const tl = $(".tl");
  if (tl && D.day) {
    const DUR = 6000;
    tl.style.setProperty("--tl-dur", DUR + "ms");
    $("#tlBg").innerHTML = D.day.map((d, i) => `<img src="${esc(d.img)}" alt="" ${i ? 'loading="lazy"' : ""} decoding="async">`).join("");
    $("#tlSteps").innerHTML = D.day.map((d, i) => `<button class="tl__step" type="button" role="tab" data-tl="${i}"><i></i><b>${esc(d.time)}</b><span>${esc(d.label)}</span></button>`).join("");
    const imgs = $$("#tlBg img"), steps = $$(".tl__step"), desc = $("#tlDesc");
    let cur = -1, timer = null, visible = false;
    const show = (i) => {
      cur = i;
      imgs.forEach((im, k) => im.classList.toggle("is-on", k === i));
      steps.forEach((st, k) => { st.classList.remove("is-on"); st.setAttribute("aria-selected", k === i); });
      void tl.offsetWidth;
      steps[i].classList.add("is-on");
      desc.textContent = D.day[i].text;
      clearTimeout(timer);
      if (visible) timer = setTimeout(() => show((cur + 1) % D.day.length), DUR);
    };
    steps.forEach((st) => st.addEventListener("click", () => show(+st.dataset.tl)));
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      tl.classList.toggle("is-paused", !visible);
      if (visible) show(cur < 0 ? 0 : cur); else clearTimeout(timer);
    }, { threshold: 0.35 }).observe(tl);
    show(0);
  }

  /* ---------- sanatçılar: baş sanatçılar + kayan sıralar ---------- */
  const ART = D.artists.map((a, i) => ({ ...a, i, styles: a.styles || [] }));
  const BG = ["#DDEEEE", "#F6DCC8", "#F3E6CC", "#E4E8EF"];
  const TIER = { headliner: "Baş sanatçı", artist: "Eğitmen", dj: "DJ", school: "Okul sahibi" };
  const sub = (a) => [a.tier === "school" ? a.school : a.styles.join(" · ") || TIER[a.tier], a.origin].filter(Boolean).join(" · ");
  const SC = D.scenes || { dance: [], stage: [], place: [] };
  const initialsOf = (n) => n.split(/\s|&/).filter(Boolean).map((p) => p[0]).join("").slice(0, 2);
  const photo = (a) => a.photo
    ? `<img class="artist-portrait" style="--headroom:${a.headroom ?? 8}%" src="${esc(a.photo)}" alt="" loading="lazy" decoding="async">`
    : SC.dance.length
      ? `<img class="is-scene" src="${esc(SC.dance[a.i % SC.dance.length])}" alt="" loading="lazy" decoding="async"><span class="acard__init acard__init--on">${esc(initialsOf(a.name))}</span>`
      : `<span class="acard__init">${esc(initialsOf(a.name))}</span>`;
  const card = (a, big) => `<button class="acard${big ? " acard--big" : ""}" type="button" data-a="${a.i}">
      <span class="acard__arch" style="--c1:${BG[a.i % BG.length]}">${photo(a)}</span>
      <b class="acard__name">${esc(a.name)}</b><span class="acard__sub">${esc(sub(a))}</span>
    </button>`;
  const circle = (a) => `<button class="scard" type="button" data-a="${a.i}"><span class="scard__img" style="--c1:${BG[a.i % BG.length]}">${photo(a)}</span><b>${esc(a.name)}</b><span>${esc(a.school || a.origin || "")}</span></button>`;
  const groups = [
    ["headliner", "Sanatçılar"], ["artist", "Eğitmenler"],
    ["dj", "DJ’ler"], ["school", "Katılımcı okullar"]
  ];
  const lineup = $("#lineup");
  const SCH = []; // katılımcı okullar şimdilik gizli (veri content.js içinde duruyor)
  const rowHTML = ([tier, label]) => {
    const members = ART.filter((a) => a.tier === tier);
    if (!members.length) return "";
    return `<div class="lrow lrow--${tier}">
      <div class="lrow__head"><h3>${label}<small>${members.length}</small></h3>
        <div class="lrow__nav"><button type="button" data-dir="-1" aria-label="Önceki"></button><button type="button" data-dir="1" aria-label="Sonraki"></button></div></div>
      <div class="lrow__track">${members.map((a) => card(a, tier === "headliner")).join("")}</div>
    </div>`;
  };
  lineup.innerHTML = groups.filter(([t]) => t !== "school").map(rowHTML).join("") +
    (SCH.length ? `<div class="lrow lrow--schools"><div class="lrow__head"><h3>Katılımcı okullar<small>${SCH.length}</small></h3></div>
      <ul class="schools">${SCH.map((o) => `<li><b>${esc(o.name)}</b><span>${esc(o.city)}</span></li>`).join("")}</ul></div>` : "");
  const judges = ART.filter((a) => a.tier === "headliner");
  if ($("#judgesTrack")) {
    $("#judgesTrack").innerHTML = judges.map((a, k) => `<button class="acard jcard" type="button" data-a="${a.i}"><span class="acard__arch" style="--c1:${BG[a.i % BG.length]}">${photo(a)}</span><b class="acard__name">${esc(a.name)}</b></button>`).join("");
    $("#jjCount").textContent = judges.length;
  }
  $("#artistCount").textContent = `(${ART.filter((a) => a.tier !== "surprise").length})`;

  if ($("#roomsTrack") && D.rooms) $("#roomsTrack").innerHTML = D.rooms.map((r) => `<figure class="room"><img src="${esc(r.img)}" alt="${esc(r.name + ", " + r.view)}" loading="lazy" decoding="async"><figcaption><b>${esc(r.name)}</b><span>${esc(r.view)} · ${r.m2} m²</span></figcaption></figure>`).join("");
  function updateTrack(track) {
    const row = track.parentElement;
    const max = track.scrollWidth - track.clientWidth;
    const start = track.scrollLeft <= 1, end = track.scrollLeft >= max - 1;
    row.classList.toggle("at-start", start);
    row.classList.toggle("at-end", end);
    row.classList.toggle("no-scroll", max <= 1);
    $('[data-dir="-1"]', row).disabled = start;
    $('[data-dir="1"]', row).disabled = end;
  }
  $$(".lrow__track").forEach((track) => {
    const update = () => updateTrack(track);
    track.addEventListener("scroll", update, { passive: true });
    new ResizeObserver(update).observe(track);
    $$("[data-dir]", track.parentElement).forEach((btn) => btn.addEventListener("click", () => {
      track.scrollBy({ left: Number(btn.dataset.dir) * track.clientWidth * 0.85,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }));
    let pointer = null, startX = 0, startScroll = 0, dragged = false;
    track.addEventListener("pointerdown", (event) => {
      dragged = false;
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      pointer = event.pointerId;
      startX = event.clientX;
      startScroll = track.scrollLeft;
    });
    track.addEventListener("pointermove", (event) => {
      if (event.pointerId !== pointer || !(event.buttons & 1)) return;
      const distance = event.clientX - startX;
      if (!dragged && Math.abs(distance) < 5) return;
      if (!dragged) {
        dragged = true;
        track.setPointerCapture(pointer);
        track.classList.add("is-drag");
      }
      track.scrollLeft = startScroll - distance;
    });
    const finish = () => {
      pointer = null;
      track.classList.remove("is-drag");
    };
    track.addEventListener("pointerup", finish);
    track.addEventListener("pointercancel", finish);
    track.addEventListener("lostpointercapture", finish);
    track.addEventListener("click", (event) => {
      if (dragged && event.detail) { event.preventDefault(); event.stopPropagation(); }
      dragged = false;
    }, true);
    track.addEventListener("dragstart", (event) => event.preventDefault());
    update();
  });

  // pencereler (sanatçı detayı, tüm sanatçılar)
  let lastSheetFocus = null;
  const openSheet = (el) => { lastSheetFocus = document.activeElement; el.hidden = false; document.body.style.overflow = "hidden"; document.body.classList.add("modal-open"); };
  function releaseArtistVideo() {
    const player = $("#asPhoto video");
    if (!player) return;
    player.pause();
    player.remove();
    player.removeAttribute("src");
    player.load();
  }
  const closeSheets = () => { releaseArtistVideo(); $$(".sheet").forEach((x) => (x.hidden = true)); if ($("#modal").hidden) { document.body.style.overflow = ""; document.body.classList.remove("modal-open"); } lastSheetFocus?.focus(); };
  function showArtist(i) {
    const a = ART[i];
    releaseArtistVideo();
    const media = $("#asPhoto");
    media.style.setProperty("--c1", BG[i % BG.length]);
    media.innerHTML = photo(a);
    $("#asTier").textContent = TIER[a.tier] || "";
    $("#asName").textContent = a.name;
    $("#asMeta").textContent = [a.school, a.styles.join(" · "), a.origin].filter(Boolean).join(" · ");
    $("#asBio").textContent = a.bio || "Biyografi yakında eklenecek.";
    const ig = $("#asInsta");
    ig.hidden = !a.instagram;
    if (a.instagram) ig.href = "https://www.instagram.com/" + a.instagram.replace(/^@/, "") + "/";
    else ig.removeAttribute("href");
    if ($("#allSheet").hidden === false) $("#allSheet").hidden = true;
    openSheet($("#artistSheet"));
    if (a.video) {
      const player = document.createElement("video");
      player.controls = true;
      player.muted = true;
      player.playsInline = true;
      player.loop = true;
      player.autoplay = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      player.preload = "metadata";
      player.setAttribute("aria-label", a.name + " dans videosu");
      if (a.photo) player.poster = a.photo;
      player.addEventListener("error", () => {
        if (player.parentNode === media) media.innerHTML = photo(a);
      }, { once: true });
      media.replaceChildren(player);
      player.src = a.video;
    }
    setTimeout(() => $("#artistSheet .modal__close").focus(), 30);
  }
  document.addEventListener("click", (e) => {
    const c = e.target.closest("[data-a]");
    if (c) showArtist(+c.dataset.a);
    if (e.target.closest("[data-all]")) { renderAll(); openSheet($("#allSheet")); setTimeout(() => $("#allSearch").focus(), 30); }
    if (e.target.closest("[data-sheet-close]")) closeSheets();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $$(".sheet").some((x) => !x.hidden)) closeSheets(); });

  // tüm sanatçılar: arama + filtre
  const CHIPS = [["all", "Tümü"], ...groups.filter(([k]) => k !== "school" || SCH.length)];
  let chip = "all";
  $("#allChips").innerHTML = CHIPS.map(([k, l]) => `<button type="button" data-chip="${esc(k)}" class="${k === "all" ? "is-on" : ""}">${esc(l)}</button>`).join("");
  $("#allChips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-chip]"); if (!b) return;
    chip = b.dataset.chip;
    $$("[data-chip]").forEach((x) => x.classList.toggle("is-on", x === b));
    renderAll();
  });
  const norm = (t) => (t || "").toLocaleLowerCase("tr");
  function renderAll() {
    const q = norm($("#allSearch").value.trim());
    const list = ART.filter((a) => a.tier !== "surprise").filter((a) => {
      if (chip !== "all" && a.tier !== chip) return false;
      return !q || [a.name, a.school, a.origin, ...a.styles].some((v) => norm(v).includes(q));
    });
    $("#allGrid").innerHTML = list.map(circle).join("");
    $("#allEmpty").hidden = list.length > 0;
  }
  $("#allSearch").addEventListener("input", renderAll);

  /* ---------- program ---------- */
  const stars = $("#stars");
  if (stars) stars.innerHTML = Array.from({ length: 70 }, () => {
    const s = Math.random() < 0.2 ? 3 : 2;
    return `<i style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 100).toFixed(1)}%;width:${s}px;height:${s}px;animation-delay:${(Math.random() * 4).toFixed(1)}s"></i>`;
  }).join("");

  /* program: Congress akışı (gün sekmeleri, arama, Programım, takvime ekle, seviye renkleri) */
  const SK = "zaya-dh-programim";
  let favs = new Set(); try { favs = new Set(JSON.parse(localStorage.getItem(SK) || "[]")); } catch (e) {}
  let pDay = 0, pQ = "", onlyFav = false;
  const ALL = D.schedule.flatMap((d, di) => d.items.map((it) => ({ ...it, di })));
  const norm2 = (t) => (t || "").toLocaleLowerCase("tr").normalize("NFD").replace(/[̀-ͯ]/g, "");
  const lvCls = (l) => { const n = norm2(l); return n.includes("ileri") ? (n.includes("orta") ? "lv-mid" : "lv-adv") : n.includes("orta") ? "lv-mid" : n.includes("baslangic") ? "lv-beg" : "lv-all"; };
  const mins = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const overlap = (a, b) => a.di === b.di && a.end && b.end && mins(a.time) < mins(b.end) && mins(b.time) < mins(a.end);
  const daysEl = $("#days"), tt = $("#timetable");
  daysEl.innerHTML = D.schedule.map((d, i) => `<button class="ptab${i === 0 ? " is-on" : ""}" role="tab" aria-selected="${i === 0}" data-i="${i}"><span>${esc(d.day)}</span><strong>${esc(d.num || d.date)}</strong></button>`).join("");
  function saveFav() { try { localStorage.setItem(SK, JSON.stringify([...favs])); } catch (e) {} }
  function renderProg() {
    $$(".ptab", daysEl).forEach((b, j) => { b.classList.toggle("is-on", j === pDay); b.setAttribute("aria-selected", j === pDay); });
    const d = D.schedule[pDay];
    $("#pDayTitle").textContent = `${d.day}, ${d.num || ""} ${d.month || ""}`.trim();
    const q = norm2(pQ);
    const rows = d.items.map((it) => ({ ...it, di: pDay })).filter((it) => (!onlyFav || favs.has(it.id)) && (!q || norm2(`${it.artist || ""} ${it.title} ${it.level || ""} ${it.place}`).includes(q)));
    const ws = rows.filter((r) => r.type === "Workshop").length;
    $("#pCount").textContent = rows.length ? `${ws} workshop · ${rows.length - ws} etkinlik` : "";
    $("#pFavN").textContent = favs.size; $("#pFavN").hidden = !favs.size; $("#pCal").hidden = !favs.size;
    $("#pFav").setAttribute("aria-pressed", onlyFav); $("#pFav span").textContent = onlyFav ? "♥" : "♡";
    if (!rows.length) { tt.innerHTML = `<div class="pempty"><strong>${onlyFav ? "Bu gün için henüz seçimin yok." : "Bu aramada sonuç yok."}</strong><span>${onlyFav ? "Kalbe dokunarak workshop seç." : "Başka bir isim ya da dans stili dene."}</span></div>`; return; }
    const groups = []; rows.forEach((r) => { const g = groups.find((x) => x.t === r.time); g ? g.rows.push(r) : groups.push({ t: r.time, rows: [r] }); });
    tt.innerHTML = groups.map((g) => `<div class="pgroup">${g.rows.map((r) => {
      if (r.type !== "Workshop") return `<div class="pevent" data-t="${esc(r.type)}"><b>${esc(r.time)}${r.end ? `<small>${esc(r.end)}</small>` : ""}</b><div><span class="pevent__k">${esc(r.type)}</span><h4>${esc(r.title)}</h4><p>${esc(r.place)}</p></div></div>`;
      const saved = favs.has(r.id), clash = saved ? [] : ALL.filter((o) => o.id !== r.id && favs.has(o.id) && overlap(o, r));
      const clashSaved = saved ? ALL.filter((o) => o.id !== r.id && favs.has(o.id) && overlap(o, r)) : [];
      const cl = saved ? clashSaved : [];
      return `<article class="wcard ${lvCls(r.level)}${saved ? " saved" : ""}">
        <div class="wcard__time"><b>${esc(r.time)}</b><small>${esc(r.end || "")}</small><span>${esc(r.place)}</span></div>
        <div class="wcard__body">${saved ? '<span class="wcard__tag">♥ Programımda</span>' : ""}
          <h4>${esc(r.artist || "")}</h4><p>${esc(r.title)}</p><span class="wcard__lvl">${esc(r.level || "")}</span>
          ${cl.length ? `<p class="wcard__clash">⚠︎ Aynı saatte başka seçimin var: ${esc(cl.map((c) => c.artist).join(", "))}</p>` : ""}</div>
        <button class="wcard__fav" type="button" data-fav="${esc(r.id)}" aria-pressed="${saved}" aria-label="${saved ? "Programımdan çıkar" : "Programıma ekle"}">${saved ? "♥" : "♡"}</button>
      </article>`; }).join("")}</div>`).join("");
  }
  daysEl.addEventListener("click", (e) => { const b = e.target.closest(".ptab"); if (b) { pDay = +b.dataset.i; renderProg(); } });
  $("#pSearch").addEventListener("input", (e) => { pQ = e.target.value; renderProg(); });
  $("#pFav").addEventListener("click", () => { onlyFav = !onlyFav; renderProg(); });
  tt.addEventListener("click", (e) => { const b = e.target.closest("[data-fav]"); if (!b) return; const id = b.dataset.fav; favs.has(id) ? favs.delete(id) : favs.add(id); saveFav(); renderProg(); });
  $("#pCal").addEventListener("click", () => {
    // seçilenleri .ics takvim dosyası olarak indir (10 dk önce hatırlatmalı). DEMO: tarih festival tarihine göre
    const base = new Date(F.startISO); const pad2 = (n) => String(n).padStart(2, "0");
    const stamp = (di, t) => { const d = new Date(base); d.setDate(d.getDate() + di); const [h, m] = t.split(":"); return `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}T${h}${m}00`; };
    const ev = ALL.filter((w) => favs.has(w.id)).map((w) => ["BEGIN:VEVENT", `UID:${w.id}@zayadanceholiday`, `DTSTART;TZID=Europe/Istanbul:${stamp(w.di, w.time)}`, `DTEND;TZID=Europe/Istanbul:${stamp(w.di, w.end || w.time)}`, `SUMMARY:${w.artist} · ${w.title}`, `LOCATION:${F.venue} · ${w.place}`, "BEGIN:VALARM", "TRIGGER:-PT10M", "ACTION:DISPLAY", "DESCRIPTION:Workshop başlıyor", "END:VALARM", "END:VEVENT"].join("\r\n"));
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Zaya Dance Holiday//Program//TR", ...ev, "END:VCALENDAR"].join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    const l = Object.assign(document.createElement("a"), { href: url, download: "zaya-programim.ics" }); document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
  });
  renderProg();

  /* Latin Nights */
  if ($("#nightCards") && D.parties) $("#nightCards").innerHTML = [...D.parties, ...D.parties].map((n, i) => `<article class="ncard swiper-slide reveal${i >= D.parties.length ? " ncard--dup" : ""}" style="--nc:${esc(n.color)};transition-delay:${i * 80}ms">${n.img ? `<img class="ncard__img" src="${esc(n.img)}" alt="${esc(n.name.join(" "))} dress code afişi" loading="lazy" decoding="async">` : ""}
      <p class="ncard__day">${esc(n.day)}</p><h3>${esc(n.name[0])}<span>${esc(n.name[1])}</span></h3>
      <p class="ncard__k" lang="en">Dress code</p><p class="ncard__dress">${esc(n.dress)}</p><p class="ncard__motto">${esc(n.motto)}</p></article>`).join("");
  // mobilde: sonsuz yatay kaydırma
  if ($("#nightSw") && window.Swiper) {
    const mq = window.matchMedia("(max-width: 860px)"); let nsw = null;
    const sync = () => {
      if (mq.matches && !nsw) {
        $$("#nightCards .ncard").forEach((c) => c.classList.add("in"));
        nsw = new Swiper("#nightSw", { loop: true, centeredSlides: true, slideToClickedSlide: true, slidesPerView: 1.32, spaceBetween: 12, grabCursor: true, speed: 420, resistanceRatio: 0.6, loopAdditionalSlides: 2 });
      } else if (!mq.matches && nsw) { nsw.destroy(true, true); nsw = null; }
    };
    sync(); mq.addEventListener("change", sync);
  }

  /* Jack & Jill */
  const JJ = D.jackjill;
  if (JJ && $("#jjWhen")) {
    $("#jjWhen").textContent = `${JJ.when} · ${JJ.place}`; $("#jjApp").textContent = JJ.app; $("#jjDeadline").textContent = JJ.deadline;
    $("#jjIos").href = JJ.ios; $("#jjAnd").href = JJ.android;
    $("#jjSteps").innerHTML = JJ.steps.map((t) => `<li>${esc(t)}</li>`).join("");
  }

  /* ---------- paketler ---------- */
  const ICONS = {
    garden: '<path d="M16 6 L24 20 H8Z M16 12 L26 28 H6Z" /><path d="M16 28 v4"/>',
    sea: '<path d="M4 14 q4 -4 8 0 t8 0 t8 0 M4 21 q4 -4 8 0 t8 0 t8 0"/><circle cx="24" cy="7" r="3"/>',
    group: '<circle cx="9" cy="11" r="3.5"/><circle cx="16" cy="9" r="3.5"/><circle cx="23" cy="11" r="3.5"/><path d="M3 26 c1 -6 11 -6 12 0 M10 25 c1 -7 11 -7 12 0 M17 26 c1 -6 11 -6 12 0"/>',
    couple: '<path d="M16 27 C 6 20, 4 14, 7 10 C 10 6, 15 8, 16 12 C 17 8, 22 6, 25 10 C 28 14, 26 20, 16 27Z"/>',
  };
  let nights = D.nights[0];
  const roomSel = D.packages.map(() => 0);
  const roomOf = (i) => (D.packages[i].rooms || [])[roomSel[i]] || { room: D.packages[i].room, add: 0 };
  const priceOf = (i) => D.packages[i].price[nights] + (roomOf(i).add || 0);
  const nightsEl = $("#nights");
  nightsEl.innerHTML = D.nights
    .map((n) => `<button role="radio" aria-checked="${n === nights}" data-n="${n}">${n} gece</button>`)
    .join("");
  $("#packages").innerHTML = D.packages
    .map((p, i) => `<article class="pkg${p.featured ? " pkg--featured" : ""} reveal" style="transition-delay:${i * 70}ms">
      ${p.badge ? `<span class="pkg__badge">${esc(p.badge)}</span>` : ""}
      ${p.rooms ? `<figure class="pkg__photo"><img src="${esc(p.rooms[0].img)}" alt="" loading="lazy" decoding="async" data-rimg="${i}"></figure>` : ""}
      <h3 class="pkg__name">${esc(p.name)}</h3>
      <p class="pkg__room" data-rname="${i}">${esc(p.rooms ? p.rooms[0].room : p.room)}</p>
      ${p.rooms && p.rooms.length > 1 ? `<div class="pkg__up" role="radiogroup" aria-label="Oda seçimi">${p.rooms.map((r, k) => `<button type="button" role="radio" aria-checked="${k === 0}" data-up="${i}:${k}">${esc(r.label)}${r.add ? `<small>+${money(r.add)}</small>` : ""}</button>`).join("")}</div>` : ""}
      ${p.guests ? `<span class="pkg__guests">${esc(p.guests)}</span>` : ""}
      <div class="pkg__price"><b data-price="${i}"></b><span>/ kişi · <em data-nlabel></em></span></div>
      <ul>${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      <div class="pkg__perf" aria-hidden="true"></div>
      <div class="pkg__stub"><span class="pkg__stub-k"><span lang="en">Zaya Dance Holiday</span> · ${esc(p.name)}</span><button class="btn ${p.featured ? "btn--sun" : "btn--line"} btn--block" data-pkg="${i}">Bu paketi seç</button></div>
    </article>`)
    .join("");
  const po = D.passOnly;
  $("#passOnly").innerHTML = `<div><h3>${esc(po.name)}</h3><p>${esc(po.note)}</p></div><b>${money(po.price)}</b><button class="btn btn--line" data-pass>Pass al</button>`;

  const cmp = D.compare;
  const cell = (v) => v === "✓" ? '<span class="yes" aria-label="Var"></span>' : v === "—" ? '<span class="no" aria-label="Yok">—</span>' : esc(v);
  $("#compareTable").innerHTML = `<thead><tr><th></th>${D.packages.map((p) => `<th${p.featured ? ' class="is-feat"' : ""}>${esc(p.name)}</th>`).join("")}</tr></thead>
    <tbody>${cmp.rows.map((r, ri) => `<tr><th>${esc(r)}</th>${D.packages.map((p) => `<td${p.featured ? ' class="is-feat"' : ""}>${cell((cmp.values[p.name] || [])[ri] || "—")}</td>`).join("")}</tr>`).join("")}
    <tr class="price-row"><th>Kişi başı</th>${D.packages.map((p, i) => `<td${p.featured ? ' class="is-feat"' : ""} data-cprice="${i}"></td>`).join("")}</tr></tbody>`;
  function renderPrices(animate) {
    $$("[data-cprice]").forEach((el) => (el.textContent = money(priceOf(+el.dataset.cprice))));
    $$("[data-price]").forEach((el) => {
      el.textContent = money(priceOf(+el.dataset.price));
      if (animate) { el.classList.remove("flip"); void el.offsetWidth; el.classList.add("flip"); }
    });
    $$("[data-nlabel]").forEach((el) => (el.textContent = nights + " gece"));
    const min = Math.min(...D.packages.map((p) => p.price[nights]));
    $("#dockPrice").textContent = money(min) + "'dan başlayan";
  }
  nightsEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-n]");
    if (!b || +b.dataset.n === nights) return;
    nights = +b.dataset.n;
    $$("button", nightsEl).forEach((x) => x.setAttribute("aria-checked", +x.dataset.n === nights));
    renderPrices(true);
  });
  renderPrices(false);
  $("#packages").addEventListener("click", (e) => {
    const b = e.target.closest("[data-up]"); if (!b) return;
    const [i, k] = b.dataset.up.split(":").map(Number);
    if (roomSel[i] === k) return;
    roomSel[i] = k; const r = D.packages[i].rooms[k];
    $$(`[data-up^="${i}:"]`).forEach((x) => x.setAttribute("aria-checked", x === b));
    const img = $(`[data-rimg="${i}"]`);
    if (img) { img.classList.add("is-swap"); setTimeout(() => { img.onload = () => img.classList.toggle("is-swap", false); img.src = r.img; }, 180); }
    $(`[data-rname="${i}"]`).textContent = r.room;
    renderPrices(true);
  });

  /* ---------- festival haritası (şematik illüstrasyon) ---------- */
  let seed = 11;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const pine = (x, y, h) => `<path d="M${x.toFixed(0)} ${(y - h).toFixed(0)}L${(x + h * 0.42).toFixed(0)} ${y.toFixed(0)}H${(x - h * 0.42).toFixed(0)}Z"/>`;
  const forest = (cx, cy, rx, ry, n) => Array.from({ length: n }, () => {
    const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd());
    return [cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r, 14 + rnd() * 12];
  });
  const trees = [
    ...forest(110, 90, 100, 70, 26), ...forest(420, 30, 90, 30, 12), ...forest(740, 110, 70, 90, 18),
    ...forest(720, 400, 70, 60, 14), ...forest(150, 230, 50, 40, 8), ...forest(470, 400, 50, 30, 6),
  ].sort((p, q) => p[1] - q[1]);
  const box = (x, y, w, h, r, fill, extra = "") =>
    `<rect x="${x + 5}" y="${y + 6}" width="${w}" height="${h}" rx="${r}" fill="rgba(16,35,58,.10)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
  const umbrella = ([x, y, c]) => `<path d="M${x - 9} ${y} a9 9 0 0 1 18 0z" fill="${c}"/><path d="M${x} ${y} v8" stroke="#10233A" stroke-width="1.2"/>`;
  const room = ([x, y]) => box(x, y, 58, 32, 6, "#FFFFFF") + `<path d="M${x + 8} ${y + 11} h42 M${x + 8} ${y + 21} h42" stroke="#DCE3E8" stroke-width="2"/>`;
  const walk = "M190 380 C 260 330, 320 290, 368 262 S 500 300, 560 312 S 630 250, 645 205";
  const P = (z) => [z.x * 8, z.y * 5];
  $("#map").innerHTML = `<svg viewBox="0 0 800 500" role="img" aria-label="Liberty Lykia festival alanları şematik haritası">
    <rect width="800" height="500" fill="#E8EFE1"/>
    <path d="M0 288 C 160 318, 300 388, 392 500 L0 500Z" fill="#F1DDBE"/>
    <path d="M0 318 C 150 346, 272 406, 348 500 L0 500Z" fill="#8AD2CF"/>
    <path d="M0 346 C 140 372, 242 428, 304 500 L0 500Z" fill="#1B7F8C"/>
    <g fill="none" stroke="#FAF7F2" stroke-width="1.6" stroke-linecap="round" opacity=".5">
      <path d="M40 420 q10 -4 20 0 t20 0"/><path d="M120 470 q10 -4 20 0 t20 0"/><path d="M20 380 q8 -3 16 0 t16 0"/>
    </g>
    <text x="36" y="468" font-family="-apple-system, BlinkMacSystemFont, Inter, sans-serif" font-weight="600" font-size="24" fill="#FAF7F2">Akdeniz</text>
    ${[[150, 352, "#E0662F"], [186, 372, "#1B7F8C"], [222, 394, "#F2B24C"], [118, 336, "#1B7F8C"]].map(umbrella).join("")}
    <g fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
      <path d="${walk}"/><path d="M368 262 C 340 214, 304 186, 292 156"/><path d="M560 312 C 544 226, 522 168, 513 118"/>
    </g>
    <path d="${walk}" fill="none" stroke="#C9D6C2" stroke-width="2" stroke-dasharray="1 9" stroke-linecap="round"/>
    ${[[222, 96], [290, 86], [236, 146], [304, 138]].map(room).join("")}
    ${box(446, 66, 136, 86, 12, "#DDEFF0", 'stroke="#1B7F8C" stroke-width="1.5"')}
    <path d="M480 66 v86 M514 66 v86 M548 66 v86 M446 109 h136" stroke="#1B7F8C" stroke-width="1" opacity=".35"/>
    ${box(588, 164, 114, 76, 12, "#FFFFFF")}
    <path d="M600 182 h90" stroke="#E0662F" stroke-width="3" stroke-linecap="round"/>
    ${box(510, 288, 100, 48, 10, "#FFFFFF")}
    <path d="M298 262 C 298 234, 340 226, 372 230 C 422 234, 442 252, 438 270 C 434 294, 390 298, 350 294 C 314 290, 298 284, 298 262Z" fill="#FFFFFF"/>
    <path d="M306 262 C 306 240, 342 234, 370 238 C 414 242, 430 256, 428 270 C 424 288, 388 290, 352 286 C 320 282, 306 278, 306 262Z" fill="#7CCBCB"/>
    <path d="M330 258 q10 -4 20 0 t20 0 M360 274 q10 -4 20 0" fill="none" stroke="#FAF7F2" stroke-width="1.6" opacity=".8"/>
    <g fill="#3C6A53">${trees.map(([x, y, h]) => pine(x, y, h)).join("")}</g>
    <text x="664" y="476" font-family="-apple-system, BlinkMacSystemFont, Inter, sans-serif" font-weight="600" font-size="16" fill="#24453A" opacity=".75">Çam ormanı</text>
    ${D.zones.map((z) => { const [x, y] = P(z); return `<g class="pin" data-z="${z.n}" tabindex="0" role="button" aria-label="${esc(z.name)}: ${esc(z.use)}"><circle class="halo" cx="${x}" cy="${y}" r="18"/><circle cx="${x}" cy="${y}" r="18"/><text x="${x}" y="${y}">${z.n}</text></g>`; }).join("")}
    <g transform="translate(752 40)"><circle r="20" fill="#FAF7F2" stroke="rgba(16,35,58,.12)"/><path d="M0 -12 L5 4 L0 1 L-5 4Z" fill="#10233A"/><text y="14" text-anchor="middle" font-size="9" font-weight="700" fill="#10233A" font-family="-apple-system, BlinkMacSystemFont, Inter, sans-serif">K</text></g>
  </svg>`;
  $("#zones").innerHTML = D.zones
    .map((z) => `<li data-z="${z.n}"><i>${z.n}</i><div><b>${esc(z.name)}</b><span>${esc(z.use)}</span></div></li>`)
    .join("");
  function focusZone(n) {
    $$("[data-z]").forEach((el) => el.classList.toggle("is-on", el.dataset.z === String(n)));
  }
  $("#mekan").addEventListener("mouseover", (e) => { const t = e.target.closest("[data-z]"); if (t) focusZone(t.dataset.z); });
  $("#mekan").addEventListener("click", (e) => { const t = e.target.closest("[data-z]"); if (t) focusZone(t.dataset.z); });
  $("#mekan").addEventListener("focusin", (e) => { const t = e.target.closest("[data-z]"); if (t) focusZone(t.dataset.z); });
  focusZone(1);

  /* ---------- SSS ---------- */
  $("#faq").innerHTML = D.faq
    .map((f) => `<details class="reveal"><summary>${esc(f.q)}<i aria-hidden="true"></i></summary><p>${esc(f.a)}</p></details>`)
    .join("");

  /* ---------- kaydırınca beliren öğeler ---------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  $$(".reveal").forEach((el) => io.observe(el));

  /* ---------- navigasyon ---------- */
  const nav = $("#nav"), burger = $("#burger"), links = $("#navLinks");
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", open);
    links.classList.toggle("is-open", open);
    nav.classList.toggle("menu-open", open);
    document.body.classList.toggle("menu-open", open);
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  $$("a", links).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  const navIO = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) $$("a", links).forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + e.target.id));
    }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  $$("main section[id]").forEach((s) => navIO.observe(s));

  /* ---------- kaydırınca güneş batar + mobil bilet çubuğu ---------- */
  const sun = $("#sun"), dock = $("#dock"), horizon = $(".horizon"), hSun = $("#horizonSun");
  let pkgVisible = false;
  new IntersectionObserver(([e]) => { pkgVisible = e.isIntersecting; onScroll(); }).observe($("#paketler"));
  const heroVis = $(".hero__visual");
  function heroExpand(y) {
    if (!heroVis) return;
    const vw = window.innerWidth;
    const pad = Math.min(48, Math.max(20, vw * 0.04));
    const max = Math.max(pad, (vw - 1280) / 2 + pad);
    const start = heroVis.offsetTop - window.innerHeight * 0.85;
    const p = Math.min(1, Math.max(0, (y - start) / (window.innerHeight * 0.55)));
    heroVis.style.setProperty("--inset", (max * (1 - p)).toFixed(1) + "px");
    heroVis.style.setProperty("--rad", (32 * (1 - p)).toFixed(1) + "px");
  }
  function onScroll() {
    const y = window.scrollY;
    heroExpand(y);
    nav.classList.toggle("is-solid", y > 20);
    if (sun && y < window.innerHeight * 1.2) sun.setAttribute("transform", `translate(0 ${Math.min(Math.max(0, y - 250) * 0.3, 220).toFixed(1)})`);
    dock.classList.toggle("is-on", y > window.innerHeight * 0.8 && !pkgVisible);
    const r = horizon ? horizon.getBoundingClientRect() : null;
    if (r && r.top < window.innerHeight && r.bottom > 0) {
      const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight + r.height)));
      hSun.setAttribute("transform", `translate(0 ${(p * 170 - 70).toFixed(1)})`);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- kayıt penceresi ---------- */
  const modal = $("#modal"), form = $("#regForm"), fe = form.elements;
  let current = null, lastFocus = null;
  const refOf = (v) => (D.refCodes || {})[v.trim().toUpperCase()] || null;

  function updateTotal() {
    const people = +fe.people.value;
    const ref = refOf(fe.code.value), typed = fe.code.value.trim().length > 0;
    const disc = ref ? 1 - ref.off / 100 : 1;
    current.ref = ref;
    const msg = $("#mCodeMsg");
    msg.textContent = ref ? `${ref.name}'in kodu · %${ref.off} indirim` : typed && fe.code.value.trim().length >= 4 ? "Bu kod geçerli değil" : "";
    msg.classList.toggle("is-ok", !!ref);
    const tr = current.transfer && fe.transfer.checked ? D.transfer : 0;
    const unit = current.unit + tr;
    const total = Math.round(unit * people * disc);
    current.total = total; current.people = people; current.disc = disc;
    $("#mTotal").textContent = money(total);
    $("#mCalc").textContent = `${money(unit)} × ${people} kişi${tr ? " · transfer dahil" : ""}${ref ? ` · %${ref.off} indirim` : ""}`;
  }
  function syncPeople() {
    const n = +fe.people.value, box = $("#mNames");
    const keep = $$("input", box).map((x) => x.value);
    box.innerHTML = n > 1 ? `<p class="names__h">Diğer katılımcılar <small>Bilet ve oda listesi için herkesin adı gerekli</small></p>` +
      Array.from({ length: n - 1 }, (_, k) => `<label class="field"><span>${k + 2}. kişi · ad soyad</span><input name="p${k + 2}" required autocomplete="off" value="${esc(keep[k] || "")}"></label>`).join("") : "";
    $("#mNameL").textContent = n > 1 ? "Ad Soyad (ödemeyi yapan)" : "Ad Soyad";
    const note = $("#mNote");
    const free = (current.max || n) - n;
    note.hidden = !(free > 0 && current.match);
    note.textContent = `Odada ${free} boş yatak kalıyor. Oraya başka bir katılımcıyı biz eşleştiriyoruz, fiyatın değişmez.`;
    $("#mTrBox").hidden = !current.transfer;
    $("#mTrPrice").textContent = `+${money(D.transfer)} kişi başı`;
  }
  function openModal(item) {
    current = item;
    lastFocus = document.activeElement;
    form.reset();
    $("#formErr").hidden = true;
    $("#mTitle").textContent = item.name;
    $("#mSub").textContent = item.sub;
    $("#step1").hidden = false; $("#step2").hidden = true; $("#stepPay").hidden = true; setStep(0);
    const lo = item.min || 1, hi = item.max || 4;
    fe.people.innerHTML = Array.from({ length: hi - lo + 1 }, (_, k) => `<option value="${lo + k}">${lo + k} kişi</option>`).join("");
    fe.people.value = hi;
    fe.people.disabled = lo === hi;
    syncPeople();
    updateTotal();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.body.classList.add("modal-open");
    setTimeout(() => form.querySelector("input").focus(), 50);
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    document.body.classList.remove("modal-open");
    lastFocus?.focus();
  }
  document.addEventListener("click", (e) => {
    const p = e.target.closest("[data-pkg]");
    if (p) {
      const pk = D.packages[+p.dataset.pkg], card = p.closest(".pkg");
      const ri = +p.dataset.pkg, rr = roomOf(ri);
      const go = () => openModal({ name: pk.name, room: rr.room, sub: `${rr.room} · ${nights} gece, her şey dahil`, unit: priceOf(ri), nights, min: pk.min, max: pk.max, match: pk.match, transfer: pk.transfer });
      if (card && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        card.classList.remove("is-torn"); void card.offsetWidth; card.classList.add("is-tearing");
        setTimeout(go, 620);
        setTimeout(() => { card.classList.remove("is-tearing"); card.classList.add("is-torn"); }, 900);
        setTimeout(() => card.classList.remove("is-torn"), 2600);
      } else go();
    }
    if (e.target.closest("[data-pass]")) openModal({ name: po.name, sub: "Tüm workshoplar ve partiler · konaklama hariç", unit: po.price });
    if (e.target.closest("[data-close]")) closeModal();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });
  fe.code.addEventListener("input", updateTotal);
  fe.transfer.addEventListener("change", updateTotal);
  fe.people.addEventListener("change", () => { syncPeople(); updateTotal(); });
  /* ---------- demo ödeme akışı ---------- */
  const setStep = (k) => $$(".msteps li").forEach((li, j) => { li.classList.toggle("is-on", j === k); li.classList.toggle("is-done", j < k); });
  let reg = {}, plan = "full";
  const fmtDate = (d) => d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
  function planRows() {
    const T = current.total, today = new Date(), fest = new Date(F.startISO);
    const before = new Date(fest); before.setDate(before.getDate() - 30);
    if (plan === "deposit") { const dep = Math.round(T * 0.3); return [[`Bugün · kapora (%30)`, dep], [`${fmtDate(before)} · kalan`, T - dep]]; }
    if (plan === "inst") { const k = Math.round(T / 3); return [0, 1, 2].map((m) => { const d = new Date(today); d.setMonth(d.getMonth() + m); return [`${m ? fmtDate(d) : "Bugün"} · ${m + 1}. taksit`, m < 2 ? k : T - 2 * k]; }); }
    return [["Bugün · tamamı", T]];
  }
  function renderPay() {
    const T = current.total;
    const PLANS = [["full", "Tamamını öde", "Tek seferde, en kolayı"], ["deposit", "Kapora ile ayır", "%30 şimdi, kalanı festivalden 30 gün önce"], ["inst", "3 taksit", "Türk kartlarına aylık eşit taksit"]];
    $("#plans").innerHTML = PLANS.map(([k, t, d]) => `<label class="plan"><input type="radio" name="plan" value="${k}" ${k === plan ? "checked" : ""}><span><b>${t}</b><small>${d}</small></span></label>`).join("");
    const rows = planRows();
    $("#paySched").innerHTML = rows.map(([l, v], i) => `<li class="${i === 0 ? "is-now" : ""}"><span>${esc(l)}</span><b>${money(v)}</b></li>`).join("") + `<li class="paysched__tot"><span>Toplam</span><b>${money(T)}</b></li>`;
    $("#payNow").textContent = money(rows[0][1]);
    $("#payNowCalc").textContent = plan === "full" ? "" : `Toplam ${money(T)}`;
    $("#payBtn").textContent = `${money(rows[0][1])} öde`;
  }
  $("#plans").addEventListener("change", (e) => { if (e.target.name === "plan") { plan = e.target.value; renderPay(); } });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = fe.name.value.trim(), email = fe.email.value.trim();
    const err = $("#formErr");
    if (!name || !/^\S+@\S+\.\S+$/.test(email)) { err.textContent = "Lütfen adını ve geçerli bir e-posta adresi yaz."; err.hidden = false; return; }
    const others = $$("#mNames input").map((x) => x.value.trim());
    if (others.some((v) => v.split(/\s+/).length < 2)) { err.textContent = "Lütfen her katılımcının adını ve soyadını yaz."; err.hidden = false; return; }
    err.hidden = true;
    reg = { name, email, names: [name, ...others], match: current.match && current.people < current.max, transfer: current.transfer && fe.transfer.checked };
    plan = "full";
    $("#payFor").textContent = `${current.name} · ${current.people} kişi${current.nights ? ` · ${current.nights} gece` : ""}`;
    $("#ccName").textContent = name.toLocaleUpperCase("tr");
    renderPay();
    $("#step1").hidden = true; $("#stepPay").hidden = false; setStep(1);
    $(".modal__panel").scrollTop = 0;
  });
  $("#payBack").addEventListener("click", () => { $("#stepPay").hidden = true; $("#step1").hidden = false; setStep(0); });
  $("#payBtn").addEventListener("click", () => {
    const btn = $("#payBtn"); btn.disabled = true; btn.classList.add("is-busy"); btn.textContent = "Bankayla iletişim kuruluyor…";
    setTimeout(() => { btn.disabled = false; btn.classList.remove("is-busy"); showTicket(); }, 1600);
  });
  function qr(seed) { // demo QR görünümü (gerçek QR değil)
    let h = 0; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const rnd = () => ((h = (h * 1103515245 + 12345) >>> 0) / 4294967296), N = 25; let r = "";
    const finder = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="#1d1d1f"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#1d1d1f"/>`;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const inF = (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9);
      if (!inF && rnd() < 0.5) r += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
    return `<svg viewBox="-1 -1 ${N + 2} ${N + 2}" shape-rendering="crispEdges"><rect x="-1" y="-1" width="${N + 2}" height="${N + 2}" fill="#fff"/><g fill="#1d1d1f">${r}</g>${finder(0, 0)}${finder(N - 7, 0)}${finder(0, N - 7)}</svg>`;
  }
  function showTicket() {
    const code = "ZDH-" + Math.random().toString(36).slice(2, 6).toUpperCase() + "-" + String(Math.floor(Math.random() * 9000) + 1000);
    const rows = planRows();
    const planText = plan === "full" ? "Tamamı ödendi" : plan === "deposit" ? `Kapora ödendi · kalan ${money(rows[1][1])}` : `1/3 taksit ödendi`;
    $("#doneText").textContent = `${reg.name.split(" ")[0]}, kaydın tamam. Bilet ${reg.email} adresine gönderildi.${reg.names.length > 1 ? ` ${reg.names.length} kişinin biletleri tek tek adlarına kesildi.` : ""}${reg.match ? " Oda arkadaşı eşleşmesi için seninle iletişime geçeceğiz." : ""}`;
    $("#eticket").innerHTML = `<div class="eticket__main">
        <span class="lockup lockup--ink"><img class="lockup__mark" src="assets/brand/zy-orange.svg" alt="" width="52" height="24"><span class="lockup__text">ZAYA<span>DANCE HOLIDAY</span></span></span>
        <h4>${esc(current.name)}</h4>
        <dl>
          <div class="eticket__who"><dt>${reg.names.length > 1 ? "Katılımcılar" : "Katılımcı"}</dt><dd>${reg.names.map(esc).join("<br>")}</dd></div>
          <div><dt>Tarih</dt><dd>${esc(F.dates)}</dd></div>
          <div><dt>Kişi</dt><dd>${current.people}${current.nights ? ` · ${current.nights} gece` : ""}</dd></div>
          <div><dt>Mekân</dt><dd>${esc(F.venue)}</dd></div>
          ${current.room ? `<div><dt>Oda</dt><dd>${esc(current.room)}</dd></div>` : ""}
          ${reg.transfer ? `<div><dt>Transfer</dt><dd>Dalaman, gidiş-dönüş</dd></div>` : ""}
          ${current.ref ? `<div><dt>Referans</dt><dd>${esc(current.ref.name)}</dd></div>` : ""}
          <div><dt>Toplam</dt><dd>${money(current.total)}</dd></div>
          <div><dt>Ödeme</dt><dd>${esc(planText)}</dd></div>
        </dl>
      </div>
      <div class="eticket__stub"><div class="eticket__qr">${qr(code)}</div><b>${code}</b><span>Kapıda okut</span></div>`;
    $("#stepPay").hidden = true; $("#step2").hidden = false; setStep(2);
    $(".modal__panel").scrollTop = 0;
  }
  $("#tCal").addEventListener("click", () => {
    const d = new Date(F.startISO), e2 = new Date(d); e2.setDate(e2.getDate() + 3);
    const f = (x) => x.toISOString().slice(0, 10).replace(/-/g, "");
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Zaya Dance Holiday//TR", "BEGIN:VEVENT", "UID:zdh-2027@zaya", `DTSTART;VALUE=DATE:${f(d)}`, `DTEND;VALUE=DATE:${f(e2)}`, "SUMMARY:Zaya Dance Holiday", `LOCATION:${F.venue}, ${F.place}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    const l = Object.assign(document.createElement("a"), { href: url, download: "zaya-dance-holiday.ics" }); document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
  });

  /* ---------- kartlarda 3B eğim ---------- */
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".pkg, .acard--big .acard__arch, .travel article");
      $$(".is-tilting").forEach((el) => { if (el !== card) { el.classList.remove("is-tilting"); el.style.transform = ""; } });
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.classList.add("is-tilting");
      card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
    });
  }

  /* ---------- pistten kareler: Swiper (coverflow) video bandı + beğen + tam ekran Reels ----------
     Kütüphane: Swiper (MIT) · github.com/nolimits4web/swiper
     Sadece kapak resimleri baştan yüklenir; ortadaki video yüklenip oynar, bitince sıradakine geçer,
     bir sonraki hazırlanır, uzaklaşanlar hafızadan atılır. */
  const rc = $("#rc"), rail = $("#rcRail");
  if (rc && D.reels && D.reels.length && window.Swiper) {
    const IG = (h) => "https://www.instagram.com/" + encodeURIComponent(h) + "/";
    const igUser = D.reelInstagram || "zayadancefest";
    $("#rcFollow").href = IG(igUser);
    $("#rcFollow").firstChild.textContent = `@${igUser}'i takip et `;
    const list = D.reels.slice();
    let inView = false, soundOn = false, raf = 0, cur = 0;

    // beğeniler (demo: bu tarayıcıda saklanır)
    const LK = "zaya-dh-begeniler";
    let liked = new Set(); try { liked = new Set(JSON.parse(localStorage.getItem(LK) || "[]")); } catch (e) {}
    const baseLikes = (src) => { let h = 7; for (const c of src) h = (h * 31 + c.charCodeAt(0)) >>> 0; return 420 + (h % 2600); };
    const likeCount = (src) => (baseLikes(src) + (liked.has(src) ? 1 : 0)).toLocaleString("tr-TR");
    const likeHTML = (r) => `<button class="rk" type="button" data-like="${esc(r.src)}" aria-pressed="${liked.has(r.src)}" aria-label="Beğen"><i aria-hidden="true"></i><span>${likeCount(r.src)}</span></button>`;
    function setLike(src, on, burstEl) {
      on ? liked.add(src) : liked.delete(src);
      try { localStorage.setItem(LK, JSON.stringify([...liked])); } catch (e) {}
      $$(`[data-like="${CSS.escape(src)}"]`).forEach((b) => { b.setAttribute("aria-pressed", on); $("span", b).textContent = likeCount(src); b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop"); });
      if (on && burstEl) { const h = document.createElement("span"); h.className = "rk-burst"; burstEl.appendChild(h); setTimeout(() => h.remove(), 900); }
    }
    const handlesHTML = (r) => r.handles && r.handles.length ? `<span>${r.handles.map((h) => `<a href="${IG(h)}" target="_blank" rel="noopener noreferrer">@${esc(h)}</a>`).join(" · ")}</span>` : "";

    rail.innerHTML = list.map((r, i) => `<figure class="swiper-slide rc__item" data-i="${i}">
        <div class="rc__frame">
          <img src="${esc(r.poster)}" alt="" loading="lazy" decoding="async">
          <video playsinline muted preload="none" data-src="${esc(r.src)}"></video>
          <span class="rc__bar"><i></i></span><span class="rl__spin" aria-hidden="true"></span>
          <div class="rc__side">${likeHTML(r)}<button class="rl__sound" type="button" aria-pressed="false" aria-label="Sesi aç"><i aria-hidden="true"></i></button></div>
          <span class="rc__open" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
        </div>
        <figcaption><b>${esc(r.title)}</b>${handlesHTML(r)}</figcaption>
      </figure>`).join("");
    const slides = () => $$(".rc__item", rail).sort((a, b) => a.dataset.i - b.dataset.i);
    const dist = (a, b) => { const n = list.length, d = Math.abs(a - b); return Math.min(d, n - d); };
    const vidOf = (el) => el && $("video", el);
    const loadV = (el, pre) => { const v = vidOf(el); if (v && !v.getAttribute("src")) { v.src = v.dataset.src; v.preload = pre; } };
    const unloadV = (el) => { const v = vidOf(el); if (!v || !v.getAttribute("src")) return; v.pause(); v.removeAttribute("src"); v.load(); el.classList.remove("is-playing", "is-loading"); };

    const sw = new Swiper(rc, {
      effect: "coverflow", loop: true, centeredSlides: true, slidesPerView: "auto", grabCursor: true, speed: 650,
      slideToClickedSlide: false, watchSlidesProgress: true, keyboard: { enabled: true, onlyInViewport: true },
      coverflowEffect: { rotate: 0, stretch: 0, depth: 220, modifier: 1, scale: 0.82, slideShadows: false },
      breakpoints: { 0: { coverflowEffect: { depth: 160, scale: 0.84 } } },
    });
    $$("[data-rc]").forEach((b) => b.addEventListener("click", () => (+b.dataset.rc > 0 ? sw.slideNext() : sw.slidePrev())));

    function activate() {
      cur = sw.realIndex;
      const els = slides();
      els.forEach((el, k) => {
        el.classList.toggle("is-on", k === cur);
        if (k !== cur) { const v = vidOf(el); if (v && !v.paused) v.pause(); $(".rc__bar i", el).style.width = "0"; }
        if (dist(k, cur) > 2) unloadV(el);
      });
      play();
    }
    function play() {
      const el = slides()[cur], v = vidOf(el); if (!v) return;
      if (!inView || !rv.hidden) { v.pause(); return; }
      loadV(el, "auto"); loadV(slides()[(cur + 1) % list.length], "metadata");
      v.muted = !soundOn; el.classList.add("is-loading");
      v.play().catch(() => {});
      cancelAnimationFrame(raf);
      const me = cur;
      const tick = () => {
        if (me !== cur) return;
        if (v.duration) {
          $(".rc__bar i", el).style.width = (v.currentTime / v.duration * 100).toFixed(2) + "%";
          if (v.ended || v.currentTime >= v.duration - 0.12) { sw.slideNext(); return; }
        }
        raf = requestAnimationFrame(tick);
      };
      tick();
    }
    sw.on("slideChange", activate);
    rail.addEventListener("playing", (e) => { const el = e.target.closest(".rc__item"); el && el.classList.remove("is-loading"); el && el.classList.add("is-playing"); }, true);
    rail.addEventListener("waiting", (e) => { const el = e.target.closest(".rc__item"); el && el.classList.add("is-loading"); }, true);

    // tıklama: kenardakine geç, ortadakini tam ekran aç; çift tıklama: beğen
    let clickT = 0;
    rail.addEventListener("click", (e) => {
      if (e.target.closest("figcaption a")) return;
      const lb = e.target.closest("[data-like]");
      if (lb) { setLike(lb.dataset.like, !liked.has(lb.dataset.like), lb.closest(".rc__frame")); return; }
      const sb = e.target.closest(".rl__sound");
      if (sb) { soundOn = !soundOn; $$(".rl__sound", rail).forEach((x) => { x.setAttribute("aria-pressed", soundOn); x.setAttribute("aria-label", soundOn ? "Sesi kapat" : "Sesi aç"); }); play(); return; }
      const el = e.target.closest(".rc__item"); if (!el) return;
      const k = +el.dataset.i;
      if (k !== cur) { sw.slideToLoop(k); return; }
      clearTimeout(clickT); clickT = setTimeout(() => openViewer(k), 260);
    });
    rail.addEventListener("dblclick", (e) => {
      const el = e.target.closest(".rc__item"); if (!el || +el.dataset.i !== cur || e.target.closest("button,a")) return;
      clearTimeout(clickT); const src = list[cur].src; if (!liked.has(src)) setLike(src, true, $(".rc__frame", el)); else setLike(src, true, $(".rc__frame", el));
    });
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) play(); else { const v = vidOf(slides()[cur]); v && v.pause(); } }, { threshold: 0.3 }).observe(rc);

    /* ---------- tam ekran Reels izleyici (yukarı-aşağı kaydırma, sesli) ---------- */
    const rv = $("#rv"), feed = $("#rvFeed");
    let vcur = -1, lastFocusRv = null, vraf = 0;
    const vslides = () => $$(".rv__slide", feed);
    function openViewer(k) {
      lastFocusRv = document.activeElement;
      const v0 = vidOf(slides()[cur]); v0 && v0.pause();
      feed.innerHTML = list.map((r) => `<section class="rv__slide">
          <img src="${esc(r.poster)}" alt="" loading="lazy" decoding="async">
          <video playsinline preload="none" data-src="${esc(r.src)}"></video>
          <span class="rl__spin" aria-hidden="true"></span>
          <div class="rv__cap"><b>${esc(r.title)}</b>${handlesHTML(r)}</div>
          <div class="rv__side">${likeHTML(r)}<button class="rl__sound rv__sound" type="button" aria-pressed="true" aria-label="Sesi kapat"><i aria-hidden="true"></i></button></div>
          <span class="rv__bar"><i></i></span>
        </section>`).join("");
      soundOn = true;
      rv.hidden = false; document.body.style.overflow = "hidden"; document.body.classList.add("modal-open");
      vcur = -1;
      requestAnimationFrame(() => { feed.scrollTop = vslides()[k].offsetTop; vActivate(k); });
      setTimeout(() => $("#rvClose").focus(), 50);
    }
    function closeViewer() {
      vslides().forEach((sl) => unloadV(sl));
      feed.innerHTML = ""; rv.hidden = true; document.body.style.overflow = ""; document.body.classList.remove("modal-open");
      const back = vcur < 0 ? cur : vcur; vcur = -1;
      $$(".rl__sound", rail).forEach((x) => { x.setAttribute("aria-pressed", soundOn); x.setAttribute("aria-label", soundOn ? "Sesi kapat" : "Sesi aç"); });
      if (back !== cur) sw.slideToLoop(back, 0); else play();
      lastFocusRv && lastFocusRv.focus && lastFocusRv.focus();
    }
    function vActivate(k) {
      const sl = vslides(); if (k < 0 || k >= sl.length || k === vcur) return;
      vcur = k;
      sl.forEach((el, j) => { if (j !== k) { const v = vidOf(el); v && v.pause(); } if (Math.abs(j - k) > 1) unloadV(el); });
      loadV(sl[k], "auto"); loadV(sl[k + 1], "metadata");
      const v = vidOf(sl[k]); v.muted = !soundOn; sl[k].classList.add("is-loading");
      v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
      cancelAnimationFrame(vraf);
      let done = false;
      const tick = () => {
        if (k !== vcur) return;
        if (v.duration) {
          $(".rv__bar i", sl[k]).style.width = (v.currentTime / v.duration * 100).toFixed(2) + "%";
          if (!done && (v.ended || v.currentTime >= v.duration - 0.12)) { done = true; if (k + 1 < sl.length) feed.scrollTo({ top: sl[k + 1].offsetTop, behavior: "smooth" }); }
        }
        vraf = requestAnimationFrame(tick);
      };
      tick();
    }
    feed.addEventListener("playing", (e) => { const el = e.target.closest(".rv__slide"); el && el.classList.remove("is-loading"); el && el.classList.add("is-playing"); }, true);
    let fst; feed.addEventListener("scroll", () => { clearTimeout(fst); fst = setTimeout(() => vActivate(Math.round(feed.scrollTop / feed.clientHeight)), 90); }, { passive: true });
    let vClickT = 0;
    feed.addEventListener("click", (e) => {
      if (e.target.closest(".rv__cap a")) return;
      const lb = e.target.closest("[data-like]");
      if (lb) { setLike(lb.dataset.like, !liked.has(lb.dataset.like), lb.closest(".rv__slide")); return; }
      const sb = e.target.closest(".rv__sound");
      const v = vidOf(vslides()[vcur]); if (!v) return;
      if (sb) { soundOn = !soundOn; v.muted = !soundOn; $$(".rv__sound", feed).forEach((x) => { x.setAttribute("aria-pressed", soundOn); x.setAttribute("aria-label", soundOn ? "Sesi kapat" : "Sesi aç"); }); return; }
      clearTimeout(vClickT); vClickT = setTimeout(() => (v.paused ? v.play() : v.pause()), 260);
    });
    feed.addEventListener("dblclick", (e) => {
      if (e.target.closest("button,a")) return;
      clearTimeout(vClickT); const sl = vslides()[vcur]; if (!sl) return; setLike(list[vcur].src, true, sl);
    });
    const step = (d) => { const sl = vslides(), t = Math.max(0, Math.min(sl.length - 1, vcur + d)); feed.scrollTo({ top: sl[t].offsetTop, behavior: "smooth" }); };
    $$("[data-rv]").forEach((b) => b.addEventListener("click", () => step(+b.dataset.rv)));
    $("#rvClose").addEventListener("click", closeViewer);
    document.addEventListener("keydown", (e) => {
      if (rv.hidden) return;
      if (e.key === "Escape") closeViewer();
      if (e.key === "ArrowDown") { e.preventDefault(); step(1); }
      if (e.key === "ArrowUp") { e.preventDefault(); step(-1); }
    });
    activate();
  }

  /* ---------- pistten kareler videosu ---------- */
  const reel = $("#reelVideo"), sound = $("#reelSound");
  if (reel) {
    new IntersectionObserver(([e]) => { if (e.isIntersecting) reel.play().catch(() => {}); else reel.pause(); }, { threshold: 0.35 }).observe(reel);
    sound.addEventListener("click", () => {
      reel.muted = !reel.muted;
      if (!reel.muted) reel.play().catch(() => {});
      sound.setAttribute("aria-pressed", String(!reel.muted));
      sound.querySelector("span").textContent = reel.muted ? "Sesi aç" : "Sesi kapat";
    });
  }

  /* ---------- bülten ---------- */
  $("#subscribe").addEventListener("submit", (e) => {
    e.preventDefault();
    e.target.hidden = true;
    $("#subNote").hidden = true;
    $("#subOk").hidden = false;
  });
})();

/* soru butonu: girişi geçince görünsün */
(() => {
  const set = () => document.body.classList.toggle("past-hero", window.scrollY > window.innerHeight * 0.5);
  const pk = document.getElementById("paketler");
  if (pk) new IntersectionObserver(([e]) => document.body.classList.toggle("at-packages", e.isIntersecting), { rootMargin: "-20% 0px -20% 0px" }).observe(pk);
  set(); window.addEventListener("scroll", set, { passive: true });
})();
