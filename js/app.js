{
  const STORIES = (window.STORIES || []).map((s, i) => ({
    ...s,
    order: i,
    words: s.body.join(" ").split(/\s+/).filter(Boolean).length
  }));
  const byId = Object.fromEntries(STORIES.map(s => [s.id, s]));
  const $ = id => document.getElementById(id);

  const CATS = [
    { key: "", label: "All files" },
    { key: "unexplained", label: "Unexplained" },
    { key: "scary", label: "Scary" },
    { key: "creepy", label: "Creepy" },
    { key: "marked", label: "Bookmarked" }
  ];
  const REGION = { us: "United States", beyond: "Beyond the US" };
  const FRIGHT = ["", "Gentle", "Mild", "Unsettling", "Frightening", "Keep the lamp on"];

  /* ---------- storage (optional: the page works without it) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem("nightdesk." + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("nightdesk." + k, JSON.stringify(v)); } catch { /* private mode */ } }
  };
  const marks = new Set(store.get("marks", []));
  const read = new Set(store.get("read", []));
  const prefs = Object.assign({ fs: 19, dark: false, rate: 1, voice: "" }, store.get("prefs", {}));
  const savePrefs = () => store.set("prefs", prefs);

  const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const mins = w => Math.max(1, Math.round(w / 200));
  const yearLabel = y => y < 0 ? `${-y} BC` : String(y);

  /* ---------- filtering ---------- */
  const state = { cat: "", q: "", region: "", status: "", fright: "", sort: "desk", unread: false, tags: new Set() };

  function matches(s, ignoreCat) {
    if (!ignoreCat) {
      if (state.cat === "marked" && !marks.has(s.id)) return false;
      if (state.cat && state.cat !== "marked" && s.category !== state.cat) return false;
    }
    if (state.region && s.region !== state.region) return false;
    if (state.status && s.status !== state.status) return false;
    if (state.fright) {
      const [lo, hi = lo] = state.fright.split("-").map(Number);
      if (s.fright < lo || s.fright > hi) return false;
    }
    if (state.unread && read.has(s.id)) return false;
    for (const t of state.tags) if (!s.tags.includes(t)) return false;
    if (state.q) {
      const hay = [s.title, s.place, s.summary, s.category, s.status, s.tags.join(" "), s.year].join(" ").toLowerCase();
      if (!state.q.split(/\s+/).every(w => hay.includes(w))) return false;
    }
    return true;
  }
  const sorters = {
    desk: (a, b) => a.order - b.order,
    old: (a, b) => a.year - b.year,
    new: (a, b) => b.year - a.year,
    fright: (a, b) => b.fright - a.fright || a.words - b.words,
    short: (a, b) => a.words - b.words,
    title: (a, b) => a.title.localeCompare(b.title)
  };
  const visible = () => STORIES.filter(s => matches(s)).sort(sorters[state.sort]);

  /* ---------- rendering the desk ---------- */
  function renderTabs() {
    $("tabs").innerHTML = CATS.map(c => {
      const n = STORIES.filter(s => matches(s, true) && (c.key === "marked" ? marks.has(s.id) : !c.key || s.category === c.key)).length;
      return `<button class="drawer" role="tab" type="button" data-cat="${c.key}" aria-selected="${state.cat === c.key}" aria-label="${c.label}, ${n} files">
        <span class="n" aria-hidden="true">${n}</span>
        <span class="holder"><span class="card">${c.label}</span></span>
        <span class="pull" aria-hidden="true"></span>
      </button>`;
    }).join("");
  }

  function renderTags() {
    const counts = {};
    STORIES.forEach(s => s.tags.forEach(t => counts[t] = (counts[t] || 0) + 1));
    const all = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b));
    $("tags").innerHTML = all.map(t =>
      `<button class="chip" type="button" data-tag="${esc(t)}" aria-pressed="${state.tags.has(t)}">${esc(t)} <span aria-hidden="true">${counts[t]}</span></button>`
    ).join("");
    $("tagcount").textContent = state.tags.size ? `(${state.tags.size} chosen)` : "";
  }

  function folderHTML(s) {
    const dots = [1, 2, 3, 4, 5].map(i => `<i class="${i <= s.fright ? "on" : ""}"></i>`).join("");
    return `<article class="folder" tabindex="0" data-id="${esc(s.id)}" data-tab="Case ${esc(yearLabel(s.year))} · ${esc(s.region === "us" ? "US" : "Beyond")}" aria-label="${esc(s.title)}. ${esc(s.category)}, ${esc(s.place)}, ${esc(yearLabel(s.year))}. Open to read.">
      <span class="stamp">${esc(s.category)}</span>
      <h3>${esc(s.title)}</h3>
      <p class="place">${esc(s.place)}</p>
      <p class="sum">${esc(s.summary)}</p>
      <div class="ftags">${s.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
      ${read.has(s.id) ? `<span class="readmark">Read</span>` : ""}
      <div class="foot">
        <span class="fright" title="Fright: ${s.fright} of 5, ${FRIGHT[s.fright]}" aria-label="Fright ${s.fright} of 5">${dots}</span>
        <span>${esc(s.status)} · ${s.words.toLocaleString()} words · ${mins(s.words)} min</span>
        <button class="mark" type="button" data-mark="${esc(s.id)}" aria-pressed="${marks.has(s.id)}" aria-label="Bookmark ${esc(s.title)}">${marks.has(s.id) ? "★" : "☆"}</button>
      </div>
    </article>`;
  }

  function render() {
    renderTabs();
    renderTags();
    const list = visible();
    $("desk").innerHTML = list.map(folderHTML).join("");
    $("empty").hidden = list.length > 0;
    const total = STORIES.length;
    $("count").textContent = list.length === total
      ? `${total} case files on the desk · ${read.size} read`
      : `${list.length} of ${total} case files`;
  }

  /* ---------- desk events ---------- */
  $("tabs").addEventListener("click", e => {
    const b = e.target.closest(".drawer"); if (!b) return;
    state.cat = b.dataset.cat; render();
  });
  $("tags").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    const t = b.dataset.tag;
    state.tags.has(t) ? state.tags.delete(t) : state.tags.add(t);
    render();
  });
  $("q").addEventListener("input", e => { state.q = e.target.value.trim().toLowerCase(); render(); });
  for (const k of ["region", "status", "fright", "sort"]) $(k).addEventListener("change", e => { state[k] = e.target.value; render(); });
  $("unread").addEventListener("change", e => { state.unread = e.target.checked; render(); });
  function reset() {
    Object.assign(state, { cat: "", q: "", region: "", status: "", fright: "", sort: "desk", unread: false });
    state.tags.clear();
    $("q").value = ""; $("unread").checked = false;
    for (const k of ["region", "status", "fright", "sort"]) $(k).value = state[k];
    render();
  }
  $("reset").addEventListener("click", reset);
  $("reset2").addEventListener("click", reset);

  function toggleMark(id) {
    marks.has(id) ? marks.delete(id) : marks.add(id);
    store.set("marks", [...marks]);
  }
  $("desk").addEventListener("click", e => {
    const m = e.target.closest("[data-mark]");
    if (m) { toggleMark(m.dataset.mark); render(); return; }
    const f = e.target.closest(".folder");
    if (f) openStory(f.dataset.id);
  });
  $("desk").addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("folder")) {
      e.preventDefault(); openStory(e.target.dataset.id);
    }
  });
  $("pick").addEventListener("click", () => {
    let pool = visible();
    if (!pool.length) pool = STORIES;
    const unread = pool.filter(s => !read.has(s.id));
    if (unread.length) pool = unread;
    openStory(pool[Math.floor(Math.random() * pool.length)].id);
  });

  /* ---------- reader ---------- */
  let current = null;
  let lastFocus = null;
  const sheet = $("sheet");

  function applyPrefs() {
    document.documentElement.style.setProperty("--fs", prefs.fs + "px");
    sheet.classList.toggle("dark", prefs.dark);
    document.body.classList.toggle("dark", prefs.dark);
    $("lampoff").setAttribute("aria-pressed", prefs.dark);
    $("lampoff").textContent = prefs.dark ? "Lamp on" : "Lamp off";
    $("lamp").setAttribute("aria-pressed", !prefs.dark);
    $("lamp").setAttribute("aria-label", `Desk lamp: ${prefs.dark ? "off" : "on"}. Press to switch ${prefs.dark ? "on" : "off"}`);
    $("lamp-label").textContent = prefs.dark ? "Lamp off" : "Lamp on";
  }

  function openStory(id, fromHash) {
    const s = byId[id]; if (!s) return;
    if (!current) lastFocus = document.activeElement;
    stopSpeech();
    current = s;
    read.add(s.id); store.set("read", [...read]);

    $("r-case").textContent = `Case file · ${yearLabel(s.year)} · ${s.region === "us" ? "United States" : "Beyond the US"}`;
    $("r-title").textContent = s.title;
    const rows = [
      ["Category", esc(s.category[0].toUpperCase() + s.category.slice(1))],
      ["Place", esc(s.place)],
      ["Year", esc(yearLabel(s.year))],
      ["Status", esc(s.status)],
      ["Fright", `${s.fright} of 5 · ${esc(FRIGHT[s.fright])}`],
      ["Tags", s.tags.map(t => `<span class="t">#${esc(t)}</span>`).join("")],
      ["Length", `${s.words.toLocaleString()} words · about ${mins(s.words)} min to read`]
    ];
    if (s.via) rows.push(["Found in", esc(s.via)]);
    $("r-meta").innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");
    $("r-sum").textContent = s.summary;
    $("r-body").innerHTML = s.body.map((p, i) => `<p data-p="${i}">${esc(p)}</p>`).join("");
    $("r-src").innerHTML = s.sources.map(x => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.label)}</a></li>`).join("");
    syncMarkBtn();

    const list = visible();
    const seq = list.some(x => x.id === s.id) ? list : STORIES;
    const i = seq.findIndex(x => x.id === s.id);
    $("prev").disabled = i <= 0;
    $("next").disabled = i >= seq.length - 1;
    $("prev").dataset.id = i > 0 ? seq[i - 1].id : "";
    $("next").dataset.id = i < seq.length - 1 ? seq[i + 1].id : "";

    $("reader").hidden = false;
    document.body.style.overflow = "hidden";
    $("paper").scrollTop = 0;
    sheet.focus();
    setStatus(speechOK ? "Press Read aloud, or tap any paragraph to start reading from there." : speechMsg);
    if (!fromHash && location.hash !== "#" + s.id) location.hash = s.id;
    render();
  }

  function closeStory() {
    if (!current) return;
    stopSpeech();
    current = null;
    $("reader").hidden = true;
    document.body.style.overflow = "";
    if (location.hash) {
      try { history.replaceState(null, "", location.pathname + location.search); } catch { location.hash = ""; }
    }
    const f = lastFocus && document.contains(lastFocus) ? lastFocus : null;
    if (f) f.focus();
  }

  function syncMarkBtn() {
    const on = current && marks.has(current.id);
    $("r-mark").setAttribute("aria-pressed", !!on);
    $("r-mark").textContent = on ? "★ Bookmarked" : "☆ Bookmark";
  }

  $("reader").addEventListener("click", e => { if (e.target.closest("[data-close]")) closeStory(); });
  $("r-mark").addEventListener("click", () => { toggleMark(current.id); syncMarkBtn(); render(); });
  $("prev").addEventListener("click", e => e.currentTarget.dataset.id && openStory(e.currentTarget.dataset.id));
  $("next").addEventListener("click", e => e.currentTarget.dataset.id && openStory(e.currentTarget.dataset.id));
  $("bigger").addEventListener("click", () => { prefs.fs = Math.min(28, prefs.fs + 1); applyPrefs(); savePrefs(); });
  $("smaller").addEventListener("click", () => { prefs.fs = Math.max(15, prefs.fs - 1); applyPrefs(); savePrefs(); });
  const toggleLamp = () => { prefs.dark = !prefs.dark; applyPrefs(); savePrefs(); };
  $("lampoff").addEventListener("click", toggleLamp);
  $("lamp").addEventListener("click", toggleLamp);
  document.addEventListener("keydown", e => {
    if (!current) return;
    if (e.key === "Escape") closeStory();
    if (e.key === "Tab") {
      const els = [...sheet.querySelectorAll("button:not([disabled]), select, input, a[href]")].filter(x => x.offsetParent);
      if (!els.length) return;
      const first = els[0], last = els[els.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === sheet)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- read aloud ---------- */
  const synth = window.speechSynthesis;
  const speechOK = !!(synth && window.SpeechSynthesisUtterance);
  const speechMsg = "Read aloud isn't available in this browser. Try Chrome, Edge or Safari.";
  let chunks = [], ci = 0, playing = false, paused = false, token = 0;

  function setStatus(t) { $("p-state").textContent = t; }

  function loadVoices() {
    if (!speechOK) return;
    const vs = synth.getVoices();
    const en = vs.filter(v => /^en/i.test(v.lang));
    const rest = vs.filter(v => !/^en/i.test(v.lang));
    const opt = v => `<option value="${esc(v.voiceURI)}">${esc(v.name)} (${esc(v.lang)})</option>`;
    $("voice").innerHTML = `<option value="">Browser default</option>` +
      (en.length ? `<optgroup label="English">${en.map(opt).join("")}</optgroup>` : "") +
      (rest.length ? `<optgroup label="Other languages">${rest.map(opt).join("")}</optgroup>` : "");
    if (prefs.voice && vs.some(v => v.voiceURI === prefs.voice)) $("voice").value = prefs.voice;
  }

  /* Split into sentence groups under ~220 characters: some browsers cut off long utterances. */
  function buildChunks(s) {
    const out = [{ p: -1, text: `${s.title}. ${s.place}, ${yearLabel(s.year)}.` }];
    s.body.forEach((para, p) => {
      const sentences = para.match(/[^.!?]+[.!?]+["'”’)]*\s*|[^.!?]+$/g) || [para];
      let buf = "";
      for (const sen of sentences) {
        if ((buf + sen).length > 220 && buf) { out.push({ p, text: buf.trim() }); buf = ""; }
        buf += sen;
      }
      if (buf.trim()) out.push({ p, text: buf.trim() });
    });
    return out;
  }

  function highlight(p) {
    const ps = $("r-body").querySelectorAll("p");
    ps.forEach(el => el.classList.toggle("now", +el.dataset.p === p));
    const el = ps[p];
    if (el) {
      const box = $("paper");
      const top = el.offsetTop - box.clientHeight / 3;
      box.scrollTo({ top: Math.max(0, top) });
    }
  }

  function speakChunk() {
    if (ci >= chunks.length) { finished(); return; }
    const c = chunks[ci];
    const u = new SpeechSynthesisUtterance(c.text);
    const v = synth.getVoices().find(x => x.voiceURI === prefs.voice);
    if (v) { u.voice = v; u.lang = v.lang; }
    u.rate = prefs.rate;
    const my = token;
    u.onend = () => { if (my !== token) return; ci++; speakChunk(); };
    u.onerror = ev => {
      if (my !== token || ev.error === "interrupted" || ev.error === "canceled") return;
      playing = false; syncPlayer(); setStatus("The voice stopped unexpectedly (" + ev.error + "). Press Read aloud to try again.");
    };
    highlight(c.p);
    const n = current.body.length;
    setStatus(c.p < 0 ? "Reading the title…" : `Reading paragraph ${c.p + 1} of ${n}`);
    synth.speak(u);
  }

  function startAt(p) {
    if (!speechOK || !current) return;
    token++;
    synth.cancel();
    chunks = buildChunks(current);
    const idx = chunks.findIndex(c => c.p === p);
    ci = idx < 0 ? 0 : idx;
    playing = true; paused = false;
    syncPlayer();
    speakChunk();
  }
  /* Pause by cancelling and remembering the place: native pause/resume is unreliable across browsers. */
  function pauseSpeech() { token++; synth.cancel(); paused = true; syncPlayer(); setStatus("Paused. Press Resume to carry on."); }
  function resumeSpeech() { token++; paused = false; syncPlayer(); speakChunk(); }
  function stopSpeech() {
    if (!speechOK) return;
    token++; synth.cancel();
    playing = false; paused = false;
    $("r-body").querySelectorAll("p.now").forEach(el => el.classList.remove("now"));
    syncPlayer();
  }
  function finished() {
    playing = false; paused = false; syncPlayer();
    $("r-body").querySelectorAll("p.now").forEach(el => el.classList.remove("now"));
    setStatus($("next").disabled ? "End of file." : "End of file. Press Next file for another.");
  }
  function syncPlayer() {
    $("play").textContent = !playing ? "Read aloud" : paused ? "Resume" : "Pause";
    $("play").setAttribute("aria-pressed", playing && !paused);
    $("stop").disabled = !playing;
    $("back").disabled = $("fwd").disabled = !playing;
  }
  function currentPara() { return chunks[ci] ? chunks[ci].p : -1; }

  if (!speechOK) {
    for (const id of ["play", "back", "fwd", "stop", "voice", "rate"]) $(id).disabled = true;
  } else {
    loadVoices();
    synth.addEventListener?.("voiceschanged", loadVoices);
    if ("onvoiceschanged" in synth && !synth.addEventListener) synth.onvoiceschanged = loadVoices;
  }
  $("play").addEventListener("click", () => {
    if (!playing) startAt(-1);
    else if (paused) resumeSpeech();
    else pauseSpeech();
  });
  $("stop").addEventListener("click", () => { stopSpeech(); setStatus("Stopped."); });
  $("back").addEventListener("click", () => startAt(Math.max(-1, currentPara() - 1)));
  $("fwd").addEventListener("click", () => {
    const p = currentPara() + 1;
    if (p >= current.body.length) { stopSpeech(); finished(); } else startAt(p);
  });
  $("r-body").addEventListener("click", e => {
    const p = e.target.closest("p[data-p]");
    if (p && speechOK) startAt(+p.dataset.p);
  });
  $("voice").addEventListener("change", e => {
    prefs.voice = e.target.value; savePrefs();
    if (playing && !paused) startAt(currentPara());
  });
  $("rate").value = prefs.rate;
  $("rate-o").textContent = Number(prefs.rate).toFixed(1) + "×";
  $("rate").addEventListener("input", e => { prefs.rate = +e.target.value; $("rate-o").textContent = prefs.rate.toFixed(1) + "×"; });
  $("rate").addEventListener("change", () => { savePrefs(); if (playing && !paused) startAt(currentPara()); });
  window.addEventListener("pagehide", () => speechOK && synth.cancel());

  /* ---------- links: index.html#mary-celeste opens that file ---------- */
  function route() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id && byId[id]) { if (!current || current.id !== id) openStory(id, true); }
    else if (current) closeStory();
  }
  window.addEventListener("hashchange", route);

  applyPrefs();
  syncPlayer();
  render();
  route();
}
