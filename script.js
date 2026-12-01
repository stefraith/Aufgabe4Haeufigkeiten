// ---------- Schritt 1 ----------
const q1fb = document.getElementById("q1fb");
const CAP = '<svg class="op" viewBox="0 0 14 16" aria-label="geschnitten"><path d="M2 14V8a5 5 0 0 1 10 0v6"/></svg>', CUP = '<svg class="op" viewBox="0 0 14 16" aria-label="vereinigt"><path d="M2 2v6a5 5 0 0 0 10 0V2"/></svg>';
document.querySelectorAll("#q1 button").forEach(b => b.addEventListener("click", () => {
  const a = b.dataset.a;
  if (a === "vereinigung") {
    q1fb.className = "feedback ok";
    q1fb.innerHTML = `Richtig. V oder S oder beides ist die Vereinigung V ${CUP} S.`;
  } else if (a === "schnitt") {
    q1fb.className = "feedback bad";
    q1fb.innerHTML = `Nicht ganz. V ${CAP} S sind nur die Bewertungen, die beide Probleme nennen. Stefan interessiert aber auch Bewertungen mit nur einem Problem.`;
  } else {
    q1fb.className = "feedback bad";
    q1fb.textContent = "Nicht ganz. Dann würden die Bewertungen fehlen, die nur einen schwachen Akku nennen.";
  }
}));

// ---------- Schritt 2: Mengendiagramm ----------
const DATA = {
  studio: { n: 180, V: 27, S: 18, both: 10 },
  buds:   { n: 270, V: 81, S: 54, both: 14 },
};
let model = "studio", hl = "VuS";
const el = id => document.getElementById(id);

function drawVenn() {
  const d = DATA[model];
  const onlyV = d.V - d.both, onlyS = d.S - d.both;
  el("omegaTxt").textContent = `alle ${d.n} Rezensionen`;
  el("tOnlyV").textContent = onlyV;
  el("tBoth").textContent = d.both;
  el("tOnlyS").textContent = onlyS;
  el("regionCalc").innerHTML =
    `Nur V: ${d.V} − ${d.both} = ${onlyV} &nbsp;|&nbsp; beides: ${d.both} &nbsp;|&nbsp; nur S: ${d.S} − ${d.both} = ${onlyS}`;
  const on = { V: [1, 0, 1], S: [0, 1, 1], VnS: [0, 0, 1], VuS: [1, 1, 1] }[hl];
  ["rOnlyV", "rOnlyS", "rBoth"].forEach((r, i) => el(r).setAttribute("fill-opacity", on[i] ? 0.45 : 0.06));
  // Schnitt in der Farbe des markierten Ereignisses
  el("rBoth").setAttribute("fill", hl === "V" ? "#1F5F7A" : hl === "S" ? "#D97706" : "#7A4A6B");
  const U = CUP, N = CAP;
  const texts = {
    V: `<span class="big">Markiert: V (Verbindungsabbrüche)</span>Dazu gehören <b>nur V (${onlyV})</b> und die <b>Mitte (${d.both})</b>. Zusammen sind das <b>${d.V} Bewertungen</b>.`,
    S: `<span class="big">Markiert: S (Akku schwach)</span>Dazu gehören <b>nur S (${onlyS})</b> und die <b>Mitte (${d.both})</b>. Zusammen sind das <b>${d.S} Bewertungen</b>.`,
    VnS: `<span class="big">Markiert: V ${N} S (beide Probleme)</span>Das ist nur die <b>Mitte</b>. Diese <b>${d.both} Bewertungen</b> nennen Verbindungsabbrüche <b>und</b> einen schwachen Akku.`,
    VuS: `<span class="big">Markiert: V ${U} S (mindestens ein Problem)</span>Dazu gehören <b>alle drei farbigen Bereiche</b>: nur V, die Mitte und nur S. Die Mitte gehört zu V und zu S, sie darf aber <b>nur einmal gezählt</b> werden.`,
  };
  el("hlText").innerHTML = texts[hl];
}
document.querySelectorAll("[data-model]").forEach(b => b.addEventListener("click", () => {
  model = b.dataset.model;
  document.querySelectorAll("[data-model]").forEach(x => x.classList.toggle("on", x === b));
  drawVenn();
}));
document.querySelectorAll("[data-hl]").forEach(b => b.addEventListener("click", () => {
  hl = b.dataset.hl;
  document.querySelectorAll("[data-hl]").forEach(x => x.classList.toggle("on", x === b));
  drawVenn();
}));
drawVenn();

// ---------- Eingaben prüfen ----------
function parse(txt, kind) {
  let s = txt.trim().replace(/\s/g, "").replace(",", ".");
  if (!s) return null;
  let pct = s.endsWith("%");
  if (pct) s = s.slice(0, -1);
  let v;
  if (s.includes("/") || s.includes(":")) {
    const [a, b] = s.split(/[\/:]/).map(Number);
    v = a / b;
  } else v = Number(s);
  if (!isFinite(v)) return null;
  if (kind === "rel" && (pct || v > 1)) v = v / 100;
  return v;
}
function checkInput(inp) {
  const kind = inp.dataset.kind, ans = Number(inp.dataset.ans);
  const v = parse(inp.value, kind);
  const mark = inp.nextElementSibling;
  if (v === null) { inp.className = ""; mark.textContent = ""; return false; }
  const ok = kind === "abs" ? Math.abs(v - ans) < 1e-9 : Math.abs(v - ans) <= 0.006;
  inp.className = ok ? "ok" : "bad";
  mark.textContent = ok ? "✓ richtig" : "✗ noch nicht";
  mark.style.color = ok ? "var(--ok)" : "var(--bad)";
  return ok;
}
document.querySelectorAll("input[data-ans]").forEach(inp => {
  inp.addEventListener("change", () => checkInput(inp));
});

el("check").addEventListener("click", () => {
  const inputs = [...document.querySelectorAll("table input")];
  const res = inputs.map(checkInput);
  const right = res.filter(Boolean).length;
  const fb = el("tableFb");
  el("showSol").disabled = false;
  if (right === inputs.length) {
    fb.className = "feedback ok";
    fb.textContent = "Alles richtig! Du hast die Siebformel sicher angewendet.";
  } else {
    fb.className = "feedback bad";
    const hint = [];
    const v = i => parse(inputs[i].value, inputs[i].dataset.kind);
    if (v(2) === 45 || v(3) === 135) hint.push("Hast du den Schnitt abgezogen? Sonst zählst du Rezensionen doppelt.");
    if (!res[0] || !res[1]) hint.push("Die fehlenden Ausgangswerte stehen bei den Schlagwörtern auf der Folie.");
    if (!res[4] || !res[5]) hint.push("Für die relative Häufigkeit teilst du die Anzahl durch n.");
    fb.textContent = `${right} von ${inputs.length} richtig. ${hint.join(" ")}`;
  }
});
el("showSol").addEventListener("click", () => { el("solution").style.display = "block"; });

