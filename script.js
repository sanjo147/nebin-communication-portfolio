// Nebin George Saji · Communication Portfolio

// [word, pronunciation, focus, start time (s) in the recording, flagged note or null]
const WORDS = [
  ["Comfortable", "KUMF-tuh-buhl", "Three syllables, not four", 0.0],
  ["Vegetable", "VEJ-tuh-buhl", "Unstressed middle syllable", 2.0],
  ["Wednesday", "WENZ-day", "Silent d", 3.2],
  ["February", "FEB-roo-uh-ree", "Smooth syllable sequence", 4.6],
  ["Library", "LYE-bruh-ree", "No extra syllable", 5.7],
  ["Probably", "PROB-uh-blee", "Natural reduction", 7.2],
  ["Different", "DIF-ruh-nt", "Two or three syllables", 8.1],
  ["Interesting", "IN-truh-sting", "Stress on the first syllable", 9.2],
  ["Business", "BIZ-nis", "Silent u", 10.4],
  ["Colleague", "KOL-eeg", "Final vowel sound", 12.1],
  ["Develop", "dih-VEL-up", "Stress on the second syllable", 13.0],
  ["Development", "dih-VEL-up-muhnt", "Stress pattern", 15.2],
  ["Determine", "dih-TUR-min", "Stress on the second syllable", 16.0, "Heard as “determined”: no -d at the end"],
  ["Opportunity", "op-uh-TOO-nuh-tee", "Stress and syllable sequence", 17.3],
  ["Necessary", "NES-uh-suh-ree", "Vowel sequence", 19.0],
  ["Specific", "spuh-SIF-ik", "Cluster and stress", 20.3],
  ["Especially", "ih-SPESH-uh-lee", "No extra syllable", 21.7],
  ["Etcetera", "et-SET-er-uh", "Say the full word", 24.1],
  ["Entrepreneur", "on-truh-pruh-NUR", "Stress on the last syllable", 25.4],
  ["Hierarchy", "HYE-uh-rahr-kee", "Syllable sequence", 27.0],
  ["Pronunciation", "pruh-nun-see-AY-shuhn", "“nun”, not “noun”", 28.5],
  ["Presentation", "prez-un-TAY-shuhn", "Stress placement", 29.9],
  ["Analysis", "uh-NAL-uh-sis", "Stress pattern", 30.8],
  ["Evaluate", "ih-VAL-yoo-ayt", "Vowel transitions", 32.6],
  ["Statistics", "stuh-TIS-tiks", "Clusters and stress", 34.7],
  ["Strategy", "STRAT-uh-jee", "Initial cluster", 36.1],
  ["Strength", "STRENGKTH", "Opening and closing clusters", 37.4],
  ["Months", "munths", "Final cluster", 38.6],
  ["Asked", "ahskt", "Final cluster", 40.4, "Final /t/ dropped: sounded like “ask”"],
  ["World", "wurld", "Vowel and final consonants", 41.2],
  ["Work", "wurk", "Different vowel from walk", 42.5],
  ["Walk", "wawk", "Silent l", 43.7],
  ["Worth", "wurth", "Vowel and th", 45.1],
  ["Three", "three", "Unvoiced th", 46.0],
  ["Thought", "thawt", "th and vowel", 47.3],
  ["Though", "thoh", "Voiced th", 48.3, "th became t: sounded like “toe”"],
  ["Clothes", "klohdhz", "Final sound", 49.2],
  ["Measure", "MEZH-uh", "The zh sound", 50.3],
  ["Vision", "VIZH-uhn", "The zh sound", 51.4],
  ["Usually", "YOO-zhoo-uh-lee", "Connected syllables", 52.8],
  ["Issue", "ISH-oo", "The sh sound", 54.2],
  ["Genre", "ZHAHN-ruh", "Soft initial zh", 55.9, "False start before the word: practise the zh opening"],
  ["Receipt", "ri-SEET", "Silent p", 60.0, "The silent p was sounded"],
  ["Debt", "det", "Silent b", 62.6, "The silent b was sounded"],
  ["Subtle", "SUT-uhl", "Silent b", 64.1],
  ["Salmon", "SAM-uhn", "Silent l", 65.3],
  ["Archive", "AHR-kive", "Stress and final sound", 66.1],
  ["Mischievous", "MIS-chuh-vuhs", "Three syllables, not four", 67.7],
  ["Rural", "ROOR-uhl", "Repeated r sounds", 68.8],
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Seek a video to t and play it
const playAt = (video, t) => {
  if (!video) return;
  const go = () => { video.currentTime = t; video.play().catch(() => {}); };
  video.readyState >= 1 ? go() : (video.addEventListener("loadedmetadata", go, { once: true }), video.load());
};

// ---- Word grid ----
const wordVideo = $("#wordVideo");
const grid = $("#wordGrid");
WORDS.forEach(([w, ipa, focus, t, flag], i) => {
  const b = document.createElement("button");
  b.className = "word" + (flag ? " word--flag" : "");
  b.dataset.t = t;
  b.dataset.end = WORDS[i + 1] ? WORDS[i + 1][3] : t + 1.4;
  b.innerHTML = `<b>${w}</b><code>${ipa}</code><small>${flag || focus}</small>`;
  b.title = `Play “${w}” at ${t.toFixed(1)} s`;
  b.addEventListener("click", () => {
    $$(".word.is-playing").forEach((x) => x.classList.remove("is-playing"));
    b.classList.add("is-playing");
    wordVideo.dataset.stop = b.dataset.end;
    playAt(wordVideo, Math.max(0, t - 0.2));
  });
  grid.appendChild(b);
});
wordVideo.addEventListener("timeupdate", () => {
  const stop = parseFloat(wordVideo.dataset.stop);
  if (stop && wordVideo.currentTime >= stop) {
    wordVideo.pause();
    delete wordVideo.dataset.stop;
    $$(".word.is-playing").forEach((x) => x.classList.remove("is-playing"));
  }
});
wordVideo.addEventListener("seeking", () => { if (!wordVideo.dataset.stop) $$(".word.is-playing").forEach((x) => x.classList.remove("is-playing")); });
$$(".words__filter button").forEach((btn) => btn.addEventListener("click", () => {
  $$(".words__filter button").forEach((x) => x.classList.toggle("is-on", x === btn));
  grid.classList.toggle("only-flag", btn.dataset.f === "flag");
}));
$('.words__filter [data-f="flag"]').textContent = `Flagged only (${WORDS.filter((w) => w[4]).length})`;

// ---- CEO speech structure ----
const ceo = $("#ceoVideo");
const steps = $$(".flow__step");
steps.forEach((s) => s.addEventListener("click", () => playAt(ceo, parseFloat(s.dataset.t))));
ceo.addEventListener("timeupdate", () => {
  let cur = null;
  steps.forEach((s) => { if (ceo.currentTime >= parseFloat(s.dataset.t)) cur = s; });
  steps.forEach((s) => s.classList.toggle("is-active", s === cur && !ceo.paused));
});
ceo.addEventListener("pause", () => steps.forEach((s) => s.classList.remove("is-active")));

// ---- Rubric cells ----
$$(".rubric__row").forEach((row) => {
  const cells = $(".cells", row);
  for (let i = 0; i < 10; i++) cells.appendChild(document.createElement("i"));
});
const fillRubric = () => $$(".rubric__row").forEach((row, r) => {
  const n = +row.dataset.score;
  $$(".cells i", row).forEach((c, i) => setTimeout(() => c.classList.toggle("on", i < n), r * 60 + i * 40));
});

// ---- Slide viewers (one per deck) ----
$$(".deck__viewer").forEach((viewer) => {
  const dir = viewer.dataset.dir, TOTAL = +viewer.dataset.total, title = viewer.dataset.title;
  const img = $(".stage__img", viewer), count = $(".stage__count", viewer), strip = $(".strip", viewer), stage = $(".stage", viewer);
  let slide = 1;
  const show = (n) => {
    slide = ((n - 1 + TOTAL) % TOTAL) + 1;
    img.src = `${dir}/slide-${slide}.png`;
    img.alt = `${title}, slide ${slide}`;
    count.textContent = `${slide} / ${TOTAL}`;
    $$("button", strip).forEach((b, i) => b.classList.toggle("is-on", i + 1 === slide));
  };
  for (let i = 1; i <= TOTAL; i++) {
    const b = document.createElement("button");
    b.innerHTML = `<img src="${dir}/slide-${i}.png" alt="Slide ${i}" loading="lazy">`;
    b.addEventListener("click", () => show(i));
    strip.appendChild(b);
  }
  show(1);
  $(".stage__nav--prev", viewer).addEventListener("click", () => show(slide - 1));
  $(".stage__nav--next", viewer).addEventListener("click", () => show(slide + 1));
  $(".stage__full", viewer).addEventListener("click", () => document.fullscreenElement ? document.exitFullscreen() : stage.requestFullscreen?.());
  stage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") show(slide + 1);
    if (e.key === "ArrowLeft") show(slide - 1);
  });
  let x0 = null;
  stage.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(slide + (dx < 0 ? 1 : -1));
    x0 = null;
  });
});

// ---- Sidebar: mobile toggle, current section, progress ----
const side = $("#side"), burger = $("#burger");
burger.addEventListener("click", () => {
  const open = side.classList.toggle("is-open");
  burger.setAttribute("aria-expanded", open);
});
$$("#sidenav a").forEach((a) => a.addEventListener("click", () => side.classList.remove("is-open")));

const links = $$("#sidenav a");
const sections = links.map((a) => $(a.getAttribute("href")));
const progress = $("#progress");
const onScroll = () => {
  const h = document.documentElement;
  progress.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
  let cur = -1;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.35) cur = i; });
  links.forEach((a, i) => a.classList.toggle("is-current", i === cur));
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---- Reveal on scroll ----
$$(".sec__head, .about, .goals, .rubric, .diag, .debrief, .spectrum, .scenario, .ceo, .adapt, .pace, .stats, .words, .sounds, .deck, .plan, .timeline, .vision")
  .forEach((el) => el.classList.add("reveal"));
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  if (e.target.classList.contains("rubric")) fillRubric();
  io.unobserve(e.target);
}), { threshold: 0.15 });
$$(".reveal").forEach((el) => io.observe(el));
