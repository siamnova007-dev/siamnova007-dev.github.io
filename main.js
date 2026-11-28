/* Renders the page from window.CONTENT. You normally don't need to edit this file. */

/** Create an element. Text is always set with textContent, never innerHTML. */
function el(tag, attrs, children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs || {})) {
    if (value === undefined || value === null || value === false) continue;
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else if (key.startsWith("on") && typeof value === "function") node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value === true ? "" : value);
  }
  for (const child of [].concat(children || [])) {
    if (child === null || child === undefined || child === false) continue;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return node;
}

/* Small inline icons (static markup, no user content). */
const ICONS = {
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3c.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5Z"/></svg>',
  hr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><path d="M16 4.5 20.5 6v3.2c0 2.6-1.8 4.3-4.5 5.3-1-.4-1.9-.9-2.6-1.6"/><path d="m15 8.7 1.2 1.2 2.3-2.4"/></svg>',
  film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 9h18M3 15h18M7.5 5v4M12 5v4M16.5 5v4M7.5 15v4M12 15v4M16.5 15v4"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
};

function icon(name) {
  const span = document.createElement("span");
  span.style.display = "contents";
  span.innerHTML = ICONS[name];
  return span;
}

// Logo: local file (logo) first, else site icon by domain, else initials badge.
function logoEl(name, logo, domain, cls) {
  const initials = String(name || "").split(/\s+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const badge = el("span", { class: "logo logo--text " + (cls || ""), text: initials, "aria-hidden": "true" });
  const src = logo || (domain ? "https://www.google.com/s2/favicons?domain=" + encodeURIComponent(domain) + "&sz=128" : null);
  if (!src) return badge;
  return el("img", {
    class: "logo " + (cls || ""), src, alt: "", loading: "lazy", width: 40, height: 40,
    onerror: (e) => e.target.replaceWith(badge),
    // Icon service returns a 16px globe for unknown sites: treat as missing.
    onload: (e) => { if (!logo && e.target.naturalWidth <= 16) e.target.replaceWith(badge); },
  });
}

function button(label, href, opts) {
  const o = opts || {};
  return el("a", {
    class: "btn" + (o.primary ? " btn--primary" : ""),
    href,
    download: o.download ? "" : null,
    target: o.external ? "_blank" : null,
    rel: o.external ? "noopener" : null,
  }, [o.icon ? icon(o.icon) : null, label]);
}

function contactButtons(c) {
  return el("div", { class: "btn-row" }, [
    button("Download CV", c.cv, { primary: true, download: true, icon: "download" }),
    button("WhatsApp", Lib.waLink(c.whatsapp), { external: true, icon: "whatsapp" }),
    button("Email", Lib.mailLink(c.email), { icon: "mail" }),
  ]);
}

function sectionHead(eyebrow, titleParts, lead) {
  return el("div", { class: "section-head reveal" }, [
    el("span", { class: "eyebrow", text: eyebrow }),
    el("h2", {}, titleParts.map((p) => (p.em ? el("em", { text: p.em }) : p))),
    lead ? el("p", { class: "lead", text: lead }) : null,
  ]);
}

/* ---------- Hero ---------- */
function renderHero(c) {
  const root = document.getElementById("home");
  const parts = String(c.name || "").trim().split(/\s+/);
  const last = parts.length > 1 ? parts.pop() : null;
  const name = el("h1", { class: "hero__name" }, last ? [parts.join(" ") + " ", el("em", { text: last })] : [parts[0] || ""]);
  const chips = el("div", { class: "hero__tagline" },
    String(c.tagline || "").split("·").map((t) => t.trim()).filter(Boolean).map((t) => el("span", { class: "chip", text: t })));

  root.append(el("div", { class: "container hero__grid" }, [
    el("div", { class: "hero__photo reveal" }, [
      el("img", { src: c.photo, alt: "Portrait of " + c.name, width: 400, height: 500, fetchpriority: "high" }),
      el("span", { class: "hero__badge", text: "Open to work & projects" }),
    ]),
    el("div", { class: "reveal" }, [
      el("span", { class: "eyebrow", text: "Hello, I'm" }),
      name,
      chips,
      el("p", { class: "lead", text: c.intro }),
      contactButtons(c),
    ]),
  ]));
  document.getElementById("nav-brand").textContent = c.name;
  document.title = c.name + " — " + c.tagline;
}

/* ---------- Roles strip ---------- */
function renderRoles() {
  const roles = [
    { n: "01", icon: "hr", title: "HR & Compliance", text: "Recruitment, policy, audits and labour-law compliance.", href: "#hr" },
    { n: "02", icon: "film", title: "Video Editing", text: "Story-first edits for YouTube, reels, brands and documentaries.", href: "#editing" },
    { n: "03", icon: "mic", title: "Content Creation", text: "Explainers that simplify hard topics, and everyday vlogs.", href: "#creator" },
  ];
  document.getElementById("roles").append(el("div", { class: "container roles" },
    roles.map((r) => el("a", { class: "card reveal", href: r.href }, [
      el("div", { class: "role__top" }, [el("span", { class: "role__icon" }, [icon(r.icon)]), el("span", { class: "role__num", text: r.n })]),
      el("h2", { class: "role__title", text: r.title }),
      el("p", { class: "role__text", text: r.text }),
      el("span", { class: "role__go" }, ["See work ", el("span", { text: "→" })]),
    ]))));
}

/* ---------- Work events: one slideshow per job ---------- */
const pad2 = (n) => String(n).padStart(2, "0");
const noMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const capOf = (p, ev) => p.caption || ev.title;

let lb;
function openLightbox(ev, start) {
  if (!lb) {
    const go = (d) => { lb.i = (lb.i + d + lb.ev.photos.length) % lb.ev.photos.length; paintLightbox(); };
    lb = { i: 0, ev: null };
    lb.img = el("img", { alt: "" });
    lb.kicker = el("span", { class: "lightbox__kicker" });
    lb.cap = el("p", { class: "lightbox__caption" });
    lb.count = el("span", { class: "lightbox__count" });
    lb.prev = el("button", { class: "lightbox__nav lightbox__nav--prev", type: "button", "aria-label": "Previous photo", onclick: () => go(-1) }, [icon("arrow")]);
    lb.next = el("button", { class: "lightbox__nav lightbox__nav--next", type: "button", "aria-label": "Next photo", onclick: () => go(1) }, [icon("arrow")]);
    lb.dlg = el("dialog", {
      class: "lightbox", "aria-label": "Photo viewer",
      onclick: (e) => { if (e.target === lb.dlg) lb.dlg.close(); },
      onkeydown: (e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); },
    }, [
      el("button", { class: "lightbox__close", type: "button", "aria-label": "Close", text: "×", onclick: () => lb.dlg.close() }),
      el("figure", { class: "lightbox__fig" }, [
        lb.img,
        el("figcaption", { class: "lightbox__meta" }, [el("div", {}, [lb.kicker, lb.cap]), lb.count]),
      ]),
      lb.prev, lb.next,
    ]);
    document.body.append(lb.dlg);
  }
  lb.ev = ev; lb.i = start; paintLightbox(); lb.dlg.showModal();
}

function paintLightbox() {
  const p = lb.ev.photos[lb.i];
  const many = lb.ev.photos.length > 1;
  lb.img.src = p.src; lb.img.alt = capOf(p, lb.ev);
  lb.kicker.textContent = lb.ev.title;
  lb.cap.textContent = p.caption || "";
  lb.count.textContent = pad2(lb.i + 1) + " / " + pad2(lb.ev.photos.length);
  lb.prev.hidden = lb.next.hidden = !many;
}

function eventShow(j) {
  const events = j.events.filter((e) => Lib.hasItems(e.photos));
  const total = events.reduce((n, e) => n + e.photos.length, 0);
  let ev = 0, ph = 0, hover = false, focus = false, inView = false, swipeX = null, swiped = false;
  const slides = el("div", { class: "show__slides" });
  const bar = el("div", { class: "show__bar", "aria-hidden": "true" });
  const kicker = el("span", { class: "show__kicker" });
  const cap = el("p", { class: "show__cap" });
  const count = el("span", { class: "show__count", "aria-live": "polite" });
  const frame = el("button", { class: "show__frame", type: "button", "aria-label": "Open photo full screen",
    onclick: () => { if (!swiped) openLightbox(events[ev], ph); swiped = false; },
    onpointerdown: (e) => { swipeX = e.clientX; },
    onpointerup: (e) => { if (swipeX === null) return; const dx = e.clientX - swipeX; swipeX = null;
      if (Math.abs(dx) > 40) { swiped = true; step(dx < 0 ? 1 : -1); } },
  }, [slides]);
  const nav = (dir, label) => el("button", { class: "show__nav show__nav--" + dir, type: "button", "aria-label": label, onclick: () => step(dir === "next" ? 1 : -1) }, [icon("arrow")]);
  const stage = el("div", { class: "show", tabindex: 0, role: "region", "aria-roledescription": "carousel", "aria-label": j.company + " events",
    onkeydown: (e) => { if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); } if (e.key === "ArrowRight") { e.preventDefault(); step(1); } },
    onmouseenter: () => { hover = true; syncPause(); }, onmouseleave: () => { hover = false; syncPause(); },
    onfocusin: () => { focus = true; syncPause(); },
    onfocusout: (e) => { if (!stage.contains(e.relatedTarget)) { focus = false; syncPause(); } },
  }, [frame, el("div", { class: "show__meta" }, [el("div", { class: "show__text" }, [kicker, cap]), count]), bar,
      total > 1 ? nav("prev", "Previous photo") : null, total > 1 ? nav("next", "Next photo") : null]);
  const cards = events.map((e, i) => el("button", { class: "events__card", type: "button", "aria-pressed": "false", onclick: () => setEvent(i, 0) }, [
    el("img", { src: e.photos[0].src, alt: "", loading: "lazy", width: 160, height: 100 }),
    el("span", { class: "events__num", text: pad2(i + 1) }),
    el("span", { class: "events__title", text: e.title }),
    el("span", { class: "events__n", text: e.photos.length + (e.photos.length > 1 ? " photos" : " photo") }),
  ]));
  const rail = el("div", { class: "events__rail", role: "group", "aria-label": "Choose an event" }, cards);
  bar.addEventListener("animationend", () => step(1, true));
  function syncPause() { stage.classList.toggle("is-paused", hover || focus || !inView); }
  function setEvent(i, p) {
    ev = (i + events.length) % events.length; const e = events[ev];
    slides.replaceChildren(...e.photos.map((x) => el("div", { class: "show__slide" }, [
      el("img", { class: "show__bg", src: x.src, alt: "", "aria-hidden": "true" }),
      el("img", { class: "show__img", src: x.src, alt: capOf(x, e) }) ])));
    bar.replaceChildren(...e.photos.map(() => el("span", {}, [el("i")])));
    kicker.textContent = pad2(ev + 1) + " · " + e.title;
    cards.forEach((c, k) => c.setAttribute("aria-pressed", String(k === ev)));
    const c = cards[ev];
    if (rail.isConnected) rail.scrollTo({ left: c.offsetLeft - rail.offsetLeft - 8, behavior: noMotion() ? "auto" : "smooth" });
    show(p);
  }
  function show(p) {
    const e = events[ev]; ph = p;
    [...slides.children].forEach((s, k) => s.classList.toggle("is-on", k === ph));
    [...bar.children].forEach((s, k) => { s.classList.remove("is-on"); s.classList.toggle("is-done", k < ph); });
    void bar.offsetWidth;
    if (bar.children[ph]) bar.children[ph].classList.add("is-on");
    cap.textContent = e.photos[ph].caption || e.title;
    count.textContent = pad2(ph + 1) + " / " + pad2(e.photos.length);
  }
  function step(d, auto) {
    if (auto && (noMotion() || total < 2)) return;
    const p = ph + d;
    if (p >= events[ev].photos.length) setEvent(ev + 1, 0);
    else if (p < 0) setEvent(ev - 1, events[(ev - 1 + events.length) % events.length].photos.length - 1);
    else show(p);
  }
  new IntersectionObserver(([en]) => { inView = en.isIntersecting; syncPause(); }, { threshold: 0.4 }).observe(stage);
  syncPause(); setEvent(0, 0);
  return el("div", { class: "events" }, [stage, events.length > 1 ? rail : null]);
}

/* ---------- HR ---------- */
function renderHR(c) {
  const hr = c.hr || {};
  const box = el("div", { class: "container" }, [
    sectionHead("HR & Compliance", ["Fair, compliant, ", { em: "human" }, " workplaces."], hr.summary),
  ]);

  if (Lib.hasItems(hr.jobs)) {
    box.append(el("h3", { class: "sub-head", text: "Experience" }), el("ol", { class: "timeline" },
      hr.jobs.map((j) => el("li", { class: "reveal" }, [
        el("span", { class: "timeline__date", text: [j.start, j.end].filter(Boolean).join(" — ") }),
        el("div", {}, [
          el("div", { class: "timeline__role", text: j.role }),
          el("div", { class: "timeline__company" }, [logoEl(j.company, j.logo, j.domain, "logo--sm"), j.company]),
          j.note ? el("p", { class: "timeline__note", text: j.note }) : null,
          Lib.hasItems(j.events) ? eventShow(j) : null,
        ]),
      ]))));
  }

  if (Lib.hasItems(hr.education)) {
    box.append(el("h3", { class: "sub-head", text: "Education" }), el("div", { class: "certs" },
      hr.education.map((cert) => el("div", { class: "card cert reveal" }, [
        logoEl(cert.issuer, cert.logo, cert.domain, "cert__icon"),
        el("div", {}, [
          el("div", { class: "cert__name", text: cert.name }),
          el("div", { class: "cert__meta", text: [cert.issuer, cert.year].filter(Boolean).join(" · ") }),
        ]),
      ]))));
  }

  if (Lib.hasItems(hr.certifications)) {
    const withImg = hr.certifications.filter((x) => x.image);
    const gallery = { title: "Certificates", photos: withImg.map((x) => ({ src: x.image, caption: x.name })) };
    box.append(el("h3", { class: "sub-head", text: "Certificates" }), el("div", { class: "cert-gallery" },
      hr.certifications.map((cert) => {
        const meta = [
          el("div", { class: "cert__name", text: cert.name }),
          el("div", { class: "cert__meta", text: [cert.issuer, cert.year].filter(Boolean).join(" · ") }),
        ];
        if (!cert.image) {
          return el("div", { class: "card cert-card reveal" }, [
            el("div", { class: "cert-card__img cert-card__img--empty" }, [logoEl(cert.issuer, cert.logo, cert.domain, "cert__icon")]),
            el("div", { class: "cert-card__body" }, meta),
          ]);
        }
        return el("button", { class: "card cert-card reveal", type: "button", "aria-label": "View certificate: " + cert.name,
          onclick: () => openLightbox(gallery, withImg.indexOf(cert)) }, [
          el("div", { class: "cert-card__img" }, [el("img", { src: cert.image, alt: "", loading: "lazy" })]),
          el("div", { class: "cert-card__body" }, meta),
        ]);
      })));
  }

  if (Lib.hasItems(hr.brands)) {
    box.append(el("h3", { class: "sub-head", text: "Worked with" }), el("div", { class: "brands reveal" },
      hr.brands.map((b) => el("span", { class: "brand" }, [logoEl(b.name, b.logo, b.domain), b.name]))));
  }

  document.getElementById("hr").append(box);
}

/* ---------- Video card (click to load) ---------- */
function videoCard(v, opts) {
  const id = Lib.youtubeId(v && v.video);
  if (!id) return null;
  const title = v.title || "Video";
  const btn = el("button", {
    type: "button",
    class: "video" + (opts && opts.large ? " video--large" : ""),
    "aria-label": "Play: " + title,
  }, [
    el("img", { src: Lib.ytThumb(id), alt: "", loading: "lazy", width: 480, height: 360 }),
    el("span", { class: "video__play" }, [icon("play")]),
  ]);
  btn.addEventListener("click", () => {
    const frame = el("div", { class: "video" + (opts && opts.large ? " video--large" : "") }, [
      el("iframe", {
        src: Lib.ytEmbed(id),
        title,
        allow: "autoplay; encrypted-media; picture-in-picture",
        allowfullscreen: true,
      }),
    ]);
    btn.replaceWith(frame);
  });
  return btn;
}

function videoItem(v, opts) {
  const card = videoCard(v, opts);
  if (!card) return null;
  return el("div", { class: "video-item reveal", "data-kind": v.kind || null }, [
    card,
    v.kind ? el("div", { class: "video-item__kind", text: v.kind }) : null,
    el("div", { class: "video-item__title", text: v.title }),
  ]);
}

/* ---------- Editing (dark band) ---------- */
function renderEditing(c) {
  const ed = c.editing || {};
  const box = el("div", { class: "container" }, [
    sectionHead("Video Editing", ["Cuts that keep ", { em: "people watching." }], "A selection of my editing work. Press play on any video."),
  ]);
  const reel = ed.showreel ? videoItem(ed.showreel, { large: true }) : null;
  if (reel) box.append(reel);
  const samples = (ed.samples || []).map((v) => videoItem(v)).filter(Boolean);
  if (samples.length) {
    box.append(el("h3", { class: "sub-head", text: "More edits" }), el("div", { class: "video-grid video-grid--3" }, samples));
  }
  document.getElementById("editing").append(box);
}

/* ---------- Software ---------- */
function renderSoftware(c) {
  const sw = c.software || {};
  const root = document.getElementById("software");
  if (!root || (!Lib.hasItems(sw.groups) && !Lib.hasItems(sw.dashboards) && !Lib.hasItems(sw.certifications))) return;
  const box = el("div", { class: "container" }, [
    sectionHead("Software", ["Tools I ", { em: "work" }, " with."], sw.intro),
  ]);
  (sw.groups || []).forEach((g) => {
    if (!Lib.hasItems(g.tools)) return;
    box.append(el("h3", { class: "sub-head", text: g.name }), el("div", { class: "tools" },
      g.tools.map((t) => el("div", { class: "card tool reveal" }, [
        t.logo
          ? el("img", { class: "tool__logo", src: t.logo, alt: "", loading: "lazy", width: 46, height: 46 })
          : el("span", { class: "tool__badge", style: `background:${t.bg};color:${t.fg}`, text: t.badge }),
        el("span", { class: "tool__name", text: t.name }),
      ]))));
  });
  if (Lib.hasItems(sw.dashboards)) {
    const gallery = { title: "Dashboards", photos: sw.dashboards.map((d) => ({ src: d.image, caption: d.title + " · " + d.tool })) };
    box.append(el("h3", { class: "sub-head", text: "Dashboards I built" }), el("div", { class: "cert-gallery" },
      sw.dashboards.map((d, i) => el("button", { class: "card cert-card reveal", type: "button", "aria-label": "View dashboard: " + d.title,
        onclick: () => openLightbox(gallery, i) }, [
        el("div", { class: "cert-card__img cert-card__img--wide" }, [el("img", { src: d.image, alt: "", loading: "lazy" })]),
        el("div", { class: "cert-card__body" }, [
          el("div", { class: "cert__name", text: d.title }),
          el("div", { class: "cert__meta", text: d.tool }),
        ]),
      ]))));
  }
  if (Lib.hasItems(sw.certifications)) {
    box.append(el("h3", { class: "sub-head", text: "Software certifications" }), el("div", { class: "certs" },
      sw.certifications.map((cert) => el("div", { class: "card cert reveal" }, [
        logoEl(cert.issuer, cert.logo, cert.domain, "cert__icon"),
        el("div", {}, [
          el("div", { class: "cert__name", text: cert.name }),
          el("div", { class: "cert__meta", text: [cert.issuer, cert.year].filter(Boolean).join(" · ") }),
        ]),
      ]))));
  }
  root.append(box);
}

/* ---------- Creator ---------- */
function renderCreator(c) {
  const cr = c.creator || {};
  const box = el("div", { class: "container" }, [
    sectionHead("Content Creator", ["Explainers & ", { em: "everyday" }, " stories."], cr.intro),
  ]);

  const items = (cr.videos || []).map((v) => videoItem(v)).filter(Boolean);
  if (items.length) {
    const kinds = [...new Set((cr.videos || []).map((v) => v.kind).filter(Boolean))];
    if (kinds.length > 1) {
      const filterBtns = ["all"].concat(kinds).map((k) => el("button", {
        type: "button", class: "filter", "aria-pressed": k === "all" ? "true" : "false", "data-filter": k,
        text: k === "all" ? "All" : k.charAt(0).toUpperCase() + k.slice(1),
      }));
      filterBtns.forEach((b) => b.addEventListener("click", () => {
        const k = b.dataset.filter;
        filterBtns.forEach((x) => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
        items.forEach((it) => { it.hidden = k !== "all" && it.dataset.kind !== k; });
      }));
      box.append(el("div", { class: "filters", role: "group", "aria-label": "Filter videos" }, filterBtns));
    }
    box.append(el("div", { class: "video-grid video-grid--3" }, items));
  }

  if (Lib.hasItems(c.socials)) {
    box.append(el("div", { class: "socials reveal" },
      c.socials.map((s) => button(s.label + " ↗", s.url, { external: true }))));
  }
  document.getElementById("creator").append(box);
}

/* ---------- Contact / footer ---------- */
function renderContact(c) {
  const links = [
    el("a", { href: Lib.mailLink(c.email), text: c.email }),
  ].concat((c.socials || []).map((s) => el("a", { href: s.url, target: "_blank", rel: "noopener", text: s.label })));

  document.getElementById("contact").append(el("div", { class: "container" }, [
    el("div", { class: "contact__orb", "aria-hidden": "true" }),
    el("span", { class: "eyebrow reveal", text: "Contact" }),
    el("h2", { class: "contact__title reveal" }, ["Let's work ", el("em", { text: "together." })]),
    el("p", { class: "lead reveal", text: "Hiring for HR & Compliance, need an editor, or want to collaborate on content? Message me." }),
    contactButtons(c),
    el("div", { class: "contact__links" }, links),
    el("div", { class: "footer-bar" }, [
      el("span", { text: "© " + new Date().getFullYear() + " " + c.name }),
      el("a", { href: "#home", text: "Back to top ↑" }),
    ]),
  ]));
}

/* ---------- Behaviour ---------- */
function setupReveal() {
  const nodes = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    nodes.forEach((n) => n.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  nodes.forEach((n) => io.observe(n));
}

function setupNav() {
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const links = [...document.querySelectorAll(".nav__links a")];
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["hr", "editing", "creator", "contact"].forEach((id) => {
    const s = document.getElementById(id);
    if (s) io.observe(s);
  });
}

/* ---------- 3D: tilt on hover (mouse only) and lazy Three.js scenes ---------- */
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function setupTilt() {
  if (reducedMotion() || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.querySelectorAll(".card, .hero__photo, .video").forEach((node) => {
    node.classList.add("tilt");
    const max = node.classList.contains("video") ? 5 : 8;
    node.addEventListener("pointermove", (e) => {
      const r = node.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      node.classList.add("is-tilting");
      node.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max * 2}deg) rotateY(${(px - 0.5) * max * 2}deg) translateY(-4px)`;
      node.style.setProperty("--gx", px * 100 + "%");
      node.style.setProperty("--gy", py * 100 + "%");
    });
    node.addEventListener("pointerleave", () => {
      node.classList.remove("is-tilting");
      node.style.transform = "";
    });
  });
}

function load3D() {
  if (reducedMotion()) return;
  try {
    const probe = document.createElement("canvas");
    if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) return;
  } catch {
    return;
  }
  const go = () => import("./scene3d.js")
    .then((m) => m.start())
    .catch((err) => console.warn("3D effects turned off:", err));
  if (document.readyState === "complete") go();
  else addEventListener("load", go, { once: true });
}

function showProblem(text) {
  const box = el("div", { class: "container", role: "alert", style: "padding:32px 16px" }, [
    el("p", { style: "background:#FFF4E5;border:1px solid #E8B86A;border-radius:12px;padding:16px 18px;color:#5A3B00", text }),
  ]);
  document.querySelector("main").prepend(box);
}

function init() {
  const c = window.CONTENT;
  if (!c) {
    showProblem("The site content could not be loaded. content.js probably has a typo (a missing comma, quote or bracket). Undo your last change in content.js and try again.");
    return;
  }
  const steps = [renderHero, renderRoles, renderHR, renderSoftware, renderEditing, renderCreator, renderContact];
  let failed = false;
  for (const render of steps) {
    try {
      render(c);
    } catch (err) {
      failed = true;
      console.error(render.name + " failed:", err);
    }
  }
  if (failed) showProblem("Part of the page could not be shown. Check your last change in content.js.");
  setupReveal();
  setupNav();
  setupTilt();
  load3D();
}

document.addEventListener("DOMContentLoaded", init);
