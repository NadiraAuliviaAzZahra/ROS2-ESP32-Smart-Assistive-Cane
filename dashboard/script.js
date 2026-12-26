/* ============================================================
   SMART ASSISTIVE CANE — Dashboard Monitoring
   Mode Demo (data dummy) & Live ROS2 (rosbridge WebSocket)
   Tanpa framework, tanpa proses build — langsung dibuka browser
   ============================================================ */

"use strict";

/* ============================================================
   1. KONFIGURASI
   ============================================================ */
const CONFIG = {
  wsUrl: "ws://localhost:9090",
  topics: {
    distance: "/smart_cane/distance",        // std_msgs/msg/Float32 (cm)
    water:    "/smart_cane/water_detected",   // std_msgs/msg/Bool
    danger:   "/smart_cane/danger_level"      // std_msgs/msg/String
  },
  thresholdCm: 50,          // ambang rintangan (parameter awal demo)
  demoIntervalMs: 500,      // periode data dummy
  historyLimit: 500,        // batas baris riwayat
  chartWindowMs: 60000,     // jendela grafik 60 detik
  roslibUrl: "https://cdn.jsdelivr.net/npm/roslib@1.3.0/build/roslib.min.js"
};

const DANGER = {
  CLEAR: "CLEAR",
  OBSTACLE: "OBSTACLE",
  WATER: "WATER",
  OBSTACLE_AND_WATER: "OBSTACLE_AND_WATER",
  UNKNOWN: "UNKNOWN"
};

/* ============================================================
   2. STATE
   ============================================================ */
const state = {
  mode: "demo",              // "demo" | "live"
  connected: false,          // status koneksi rosbridge (live)
  lastData: null,            // { distance, water, danger, ts, source }
  history: [],               // riwayat EVENT perubahan kondisi
  stats: {
    total: 0,
    sumDist: 0,
    countDist: 0,
    minDist: null,
    changes: 0,
    dist: { CLEAR: 0, OBSTACLE: 0, WATER: 0, OBSTACLE_AND_WATER: 0, UNKNOWN: 0 }
  },
  chart: [],                 // [{ t, distance, water }]
  prevDanger: null,
  demoTimer: null,
  ros: null,                 // instance ROSLIB.Ros
  rosSubs: [],
  demo: {
    distance: 120,
    target: 120,
    water: false,
    waterUntil: 0,
    nextWaterAt: 0
  }
};

/* ============================================================
   3. UTIL
   ============================================================ */
const $ = (id) => document.getElementById(id);

function fmtTime(ts) {
  const d = new Date(ts);
  return d.toLocaleTimeString("id-ID", { hour12: false }) +
    "." + String(d.getMilliseconds()).padStart(3, "0");
}

function fmtClock(ts) {
  return new Date(ts).toLocaleTimeString("id-ID", { hour12: false });
}

function classify(distance, water) {
  // distance null/NaN/bukan angka -> data tidak valid -> UNKNOWN
  if (typeof distance !== "number" || !isFinite(distance) || distance < 0) {
    return DANGER.UNKNOWN;
  }
  const obstacle = distance <= CONFIG.thresholdCm;
  if (obstacle && water) return DANGER.OBSTACLE_AND_WATER;
  if (water) return DANGER.WATER;
  if (obstacle) return DANGER.OBSTACLE;
  return DANGER.CLEAR;
}

function dangerClass(d) {
  switch (d) {
    case DANGER.CLEAR: return "danger-clear";
    case DANGER.OBSTACLE: return "danger-obstacle";
    case DANGER.WATER: return "danger-water";
    case DANGER.OBSTACLE_AND_WATER: return "danger-both";
    default: return "danger-unknown";
  }
}

function dangerLabel(d) {
  return d; // nama klasifikasi sudah sesuai spesifikasi
}

/* ============================================================
   4. NAVIGASI SIDEBAR
   ============================================================ */
const sectionTitles = {
  ringkasan: "Ringkasan",
  grafik: "Grafik Real-time",
  riwayat: "Riwayat Deteksi",
  statistik: "Statistik",
  koneksi: "Koneksi ROS2",
  tentang: "Tentang Proyek"
};

function initNav() {
  const links = document.querySelectorAll(".nav-link");
  links.forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const sec = a.dataset.section;
      showSection(sec);
      // tutup sidebar di mobile
      $("sidebar").classList.remove("open");
      const ov = document.querySelector(".overlay");
      if (ov) ov.classList.remove("show");
    });
  });

  $("menuBtn").addEventListener("click", () => {
    $("sidebar").classList.toggle("open");
    let ov = document.querySelector(".overlay");
    if (!ov) {
      ov = document.createElement("div");
      ov.className = "overlay";
      document.body.appendChild(ov);
      ov.addEventListener("click", () => {
        $("sidebar").classList.remove("open");
        ov.classList.remove("show");
      });
    }
    ov.classList.toggle("show", $("sidebar").classList.contains("open"));
  });
}

function showSection(id) {
  document.querySelectorAll(".section").forEach((s) => s.classList.remove("active"));
  document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
  const sec = $(id);
  const link = document.querySelector(`.nav-link[data-section="${id}"]`);
  if (sec) sec.classList.add("active");
  if (link) link.classList.add("active");
  $("sectionTitle").textContent = sectionTitles[id] || "Ringkasan";
  if (id === "grafik") drawChart(); // gambar ulang saat panel terbuka
}

/* ============================================================
   5. TAMPILAN (RENDER)
   ============================================================ */
function renderData(d) {
  // d = { distance, water, danger, ts, source }
  state.lastData = d;

  // --- Jarak ---
  const distEl = $("distanceValue");
  const footEl = $("distanceFoot");
  const gauge = $("distanceGauge");
  if (typeof d.distance === "number" && isFinite(d.distance) && d.distance >= 0) {
    distEl.textContent = d.distance.toFixed(1);
    const pct = Math.max(0, Math.min(100, (d.distance / 400) * 100));
    gauge.style.width = pct + "%";
    gauge.classList.toggle("near", d.distance <= CONFIG.thresholdCm);
    if (d.distance <= CONFIG.thresholdCm) {
      footEl.textContent = `Di bawah ambang ${CONFIG.thresholdCm} cm — rintangan terdeteksi`;
    } else {
      footEl.textContent = `Ambang rintangan ${CONFIG.thresholdCm} cm`;
    }
  } else {
    distEl.textContent = "--";
    gauge.style.width = "0%";
    gauge.classList.remove("near");
    footEl.textContent = "Data jarak tidak valid";
  }

  // --- Genangan air ---
  const wEl = $("waterValue");
  const wFoot = $("waterFoot");
  if (d.water === true) {
    wEl.textContent = "TERDETEKSI";
    wEl.className = "yes";
    wFoot.textContent = "Air terdeteksi pada sensor FC-37";
  } else if (d.water === false) {
    wEl.textContent = "TIDAK ADA";
    wEl.className = "no";
    wFoot.textContent = "Permukaan kering";
  } else {
    wEl.textContent = "--";
    wEl.className = "";
    wFoot.textContent = "Data tidak valid";
  }

  // --- Kondisi bahaya ---
  const dEl = $("dangerValue");
  const dFoot = $("dangerFoot");
  dEl.textContent = dangerLabel(d.danger);
  dEl.className = "danger-chip " + dangerClass(d.danger);
  dFoot.textContent = dangerFootnote(d.danger, d);

  // --- Status koneksi ---
  renderConnection();

  // --- Waktu update terakhir ---
  $("lastUpdate").innerHTML = `Terakhir: <strong>${fmtClock(d.ts)}</strong>`;

  // --- Statistik & distribusi ---
  updateStats(d);

  // --- Riwayat (event perubahan kondisi) ---
  recordEvent(d);

  // --- Grafik ---
  pushChartPoint(d);
}

function dangerFootnote(danger, d) {
  switch (danger) {
    case DANGER.CLEAR: return "Tidak ada bahaya terdeteksi";
    case DANGER.OBSTACLE: return `Objek pada ${d.distance.toFixed(1)} cm ≤ ${CONFIG.thresholdCm} cm`;
    case DANGER.WATER: return "Genangan air terdeteksi";
    case DANGER.OBSTACLE_AND_WATER: return "Rintangan & genangan air bersamaan";
    default:
      if (state.mode === "live" && !state.connected) {
        return "Koneksi ROS2 terputus";
      }
      return "Data tidak valid atau koneksi terputus";
  }
}

function renderConnection() {
  const el = $("connValue");
  const foot = $("connFoot");
  const stateEl = $("connState");
  const pill = $("modePill");
  const pillText = $("modePillText");
  const badge = $("badgeMode");

  if (state.mode === "demo") {
    el.textContent = "DEMO";
    el.className = "conn-chip conn-off";
    foot.textContent = "Mode demo — tanpa ROS2";
    stateEl.textContent = "Mode demo (tanpa ROS2)";
    stateEl.className = "conn-state";
    pill.className = "mode-pill";
    pillText.textContent = "MODE: DEMO";
    badge.textContent = "DEMO";
    badge.className = "badge-mode";
    $("demoBanner").hidden = false;
    document.body.classList.add("demo-active");
  } else {
    $("demoBanner").hidden = true;
    document.body.classList.remove("demo-active");
    badge.textContent = "LIVE ROS2";
    badge.className = "badge-mode live";
    if (state.connected) {
      el.textContent = "ONLINE";
      el.className = "conn-chip conn-on";
      foot.textContent = "Terhubung ke rosbridge";
      stateEl.textContent = "Terhubung";
      stateEl.className = "conn-state on";
      pill.className = "mode-pill live";
      pillText.textContent = "MODE: LIVE ROS2";
    } else {
      el.textContent = "OFFLINE";
      el.className = "conn-chip conn-off";
      foot.textContent = "Tidak ada koneksi rosbridge";
      stateEl.textContent = "Terputus";
      stateEl.className = "conn-state err";
      pill.className = "mode-pill off";
      pillText.textContent = "MODE: LIVE — PUTUS";
    }
  }
}

/* ============================================================
   6. STATISTIK
   ============================================================ */
function updateStats(d) {
  const s = state.stats;
  s.total++;

  if (typeof d.distance === "number" && isFinite(d.distance) && d.distance >= 0) {
    s.sumDist += d.distance;
    s.countDist++;
    if (s.minDist === null || d.distance < s.minDist) s.minDist = d.distance;
  }

  s.dist[d.danger] = (s.dist[d.danger] || 0) + 1;

  $("statTotal").textContent = s.total.toLocaleString("id-ID");
  $("statAvg").textContent = s.countDist
    ? (s.sumDist / s.countDist).toFixed(1) + " cm"
    : "--";
  $("statMin").textContent = s.minDist !== null ? s.minDist.toFixed(1) + " cm" : "--";
  $("statChanges").textContent = s.changes.toLocaleString("id-ID");

  // bar distribusi
  const max = Math.max(1, ...Object.values(s.dist));
  document.querySelectorAll(".dist-num").forEach((el) => {
    const k = el.dataset.num;
    const v = s.dist[k] || 0;
    el.textContent = v.toLocaleString("id-ID");
    const bar = el.parentElement.querySelector(".dist-bar i");
    if (bar) bar.style.width = ((v / max) * 100).toFixed(1) + "%";
  });
}

function resetStats() {
  state.stats = {
    total: 0, sumDist: 0, countDist: 0, minDist: null, changes: 0,
    dist: { CLEAR: 0, OBSTACLE: 0, WATER: 0, OBSTACLE_AND_WATER: 0, UNKNOWN: 0 }
  };
  $("statTotal").textContent = "0";
  $("statAvg").textContent = "--";
  $("statMin").textContent = "--";
  $("statChanges").textContent = "0";
  document.querySelectorAll(".dist-num").forEach((el) => (el.textContent = "0"));
  document.querySelectorAll(".dist-bar i").forEach((el) => (el.style.width = "0%"));
}

/* ============================================================
   7. RIWAYAT DETEKSI (event perubahan kondisi)
   ============================================================ */
function recordEvent(d) {
  if (state.prevDanger !== d.danger) {
    state.stats.changes++;
    state.prevDanger = d.danger;

    state.history.unshift({
      ts: d.ts,
      distance: d.distance,
      water: d.water,
      danger: d.danger,
      source: d.source
    });
    if (state.history.length > CONFIG.historyLimit) state.history.pop();
    renderHistory();
  }
}

function renderHistory() {
  const body = $("historyBody");
  if (state.history.length === 0) {
    body.innerHTML = '<tr class="empty-row"><td colspan="5">Belum ada riwayat deteksi.</td></tr>';
    return;
  }
  const rows = state.history.map((h) => {
    const dist = (typeof h.distance === "number" && isFinite(h.distance) && h.distance >= 0)
      ? h.distance.toFixed(1) : "—";
    const water = h.water === true ? "Ya" : h.water === false ? "Tidak" : "—";
    const src = h.source === "DEMO"
      ? '<span class="src-demo">DEMO</span>'
      : '<span class="src-live">LIVE</span>';
    return `<tr>
      <td>${fmtTime(h.ts)}</td>
      <td>${dist}</td>
      <td>${water}</td>
      <td><span class="chip ${chipClass(h.danger)}">${h.danger}</span></td>
      <td>${src}</td>
    </tr>`;
  }).join("");
  body.innerHTML = rows;
}

function chipClass(d) {
  switch (d) {
    case DANGER.CLEAR: return "c-clear";
    case DANGER.OBSTACLE: return "c-obst";
    case DANGER.WATER: return "c-water";
    case DANGER.OBSTACLE_AND_WATER: return "c-both";
    default: return "c-unknown";
  }
}

/* ============================================================
   8. EKSPOR CSV & RESET
   ============================================================ */
function exportCSV() {
  if (state.history.length === 0) {
    alert("Riwayat masih kosong — tidak ada data untuk diekspor.");
    return;
  }
  const head = "waktu;jarak_cm;genangan_air;kondisi_bahaya;sumber";
  const lines = state.history.map((h) => {
    const dist = (typeof h.distance === "number" && isFinite(h.distance) && h.distance >= 0)
      ? h.distance.toFixed(1) : "";
    const water = h.water === true ? "true" : h.water === false ? "false" : "";
    return `${new Date(h.ts).toISOString()};${dist};${water};${h.danger};${h.source}`;
  });
  const csv = "\uFEFF" + head + "\n" + lines.join("\n"); // BOM agar Excel Indonesia membaca UTF-8
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
  a.href = url;
  a.download = `smart_cane_riwayat_${stamp}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function resetHistory() {
  if (state.history.length === 0 && state.stats.total === 0) return;
  if (!confirm("Reset seluruh riwayat deteksi dan statistik sesi ini?")) return;
  state.history = [];
  state.prevDanger = null;
  state.chart = [];
  resetStats();
  renderHistory();
  drawChart();
}

/* ============================================================
   9. GRAFIK REAL-TIME (canvas, tanpa library)
   ============================================================ */
function pushChartPoint(d) {
  const now = d.ts || Date.now();
  state.chart.push({ t: now, distance: d.distance, water: d.water === true });
  const cutoff = now - CONFIG.chartWindowMs;
  while (state.chart.length && state.chart[0].t < cutoff) state.chart.shift();
  if (state.chart.length > 600) state.chart.splice(0, state.chart.length - 600);
  drawChart();
}

function drawChart() {
  const canvas = $("chart");
  if (!canvas || !canvas.offsetParent) return; // panel tidak terlihat
  const ctx = canvas.getContext("2d");

  // resolusi tajam (HiDPI)
  const cssW = canvas.clientWidth || 900;
  const cssH = 340;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = cssW * dpr;
  canvas.height = cssH * dpr;
  canvas.style.height = cssH + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const W = cssW, H = cssH;
  const pad = { l: 46, r: 16, t: 14, b: 30 };
  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;

  ctx.clearRect(0, 0, W, H);

  // latar
  ctx.fillStyle = "#fbfcfe";
  ctx.fillRect(pad.l, pad.t, plotW, plotH);

  const now = Date.now();
  const t0 = now - CONFIG.chartWindowMs;
  const yMax = 400; // jangkauan HC-SR04

  // --- garis ambang 50 cm ---
  const yThr = pad.t + plotH - (CONFIG.thresholdCm / yMax) * plotH;
  ctx.save();
  ctx.strokeStyle = "#c0392b";
  ctx.lineWidth = 1.4;
  ctx.setLineDash([6, 5]);
  ctx.beginPath();
  ctx.moveTo(pad.l, yThr);
  ctx.lineTo(pad.l + plotW, yThr);
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = "#c0392b";
  ctx.font = "600 10.5px 'Segoe UI', sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`ambang ${CONFIG.thresholdCm} cm`, pad.l + 6, yThr - 5);

  // --- sumbu Y ---
  ctx.strokeStyle = "#e3e8ef";
  ctx.fillStyle = "#8a99ad";
  ctx.font = "10.5px 'Segoe UI', sans-serif";
  ctx.textAlign = "right";
  ctx.lineWidth = 1;
  [0, 100, 200, 300, 400].forEach((v) => {
    const y = pad.t + plotH - (v / yMax) * plotH;
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(pad.l + plotW, y);
    ctx.stroke();
    ctx.fillText(String(v), pad.l - 8, y + 3.5);
  });
  ctx.save();
  ctx.translate(12, pad.t + plotH / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = "center";
  ctx.fillStyle = "#66788f";
  ctx.font = "600 11px 'Segoe UI', sans-serif";
  ctx.fillText("Jarak (cm)", 0, 0);
  ctx.restore();

  // --- sumbu X (waktu) ---
  ctx.textAlign = "center";
  ctx.fillStyle = "#8a99ad";
  ctx.font = "10.5px 'Segoe UI', sans-serif";
  for (let i = 0; i <= 6; i++) {
    const t = t0 + (CONFIG.chartWindowMs / 6) * i;
    const x = pad.l + (plotW / 6) * i;
    ctx.fillText(i === 6 ? "sekarang" : `-${60 - i * 10}s`, x, H - 10);
  }

  const pts = state.chart.filter((p) => p.t >= t0);
  if (pts.length < 2) {
    ctx.fillStyle = "#8a99ad";
    ctx.font = "italic 13px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Belum cukup data untuk grafik…", pad.l + plotW / 2, pad.t + plotH / 2);
    return;
  }

  const xOf = (t) => pad.l + ((t - t0) / CONFIG.chartWindowMs) * plotW;
  const yOf = (v) => pad.t + plotH - (Math.max(0, Math.min(yMax, v)) / yMax) * plotH;

  // area di bawah garis
  ctx.beginPath();
  ctx.moveTo(xOf(pts[0].t), pad.t + plotH);
  pts.forEach((p) => {
    if (typeof p.distance === "number" && isFinite(p.distance) && p.distance >= 0) {
      ctx.lineTo(xOf(p.t), yOf(p.distance));
    }
  });
  ctx.lineTo(xOf(pts[pts.length - 1].t), pad.t + plotH);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, pad.t, 0, pad.t + plotH);
  grad.addColorStop(0, "rgba(45,84,135,.22)");
  grad.addColorStop(1, "rgba(45,84,135,.02)");
  ctx.fillStyle = grad;
  ctx.fill();

  // garis jarak
  ctx.beginPath();
  let started = false;
  pts.forEach((p) => {
    if (typeof p.distance === "number" && isFinite(p.distance) && p.distance >= 0) {
      const x = xOf(p.t), y = yOf(p.distance);
      if (!started) { ctx.moveTo(x, y); started = true; }
      else ctx.lineTo(x, y);
    } else {
      started = false; // putus di data tidak valid
    }
  });
  ctx.strokeStyle = "#2d5487";
  ctx.lineWidth = 2.2;
  ctx.lineJoin = "round";
  ctx.stroke();

  // titik genangan air
  ctx.fillStyle = "#2c6e9e";
  pts.forEach((p) => {
    if (p.water && typeof p.distance === "number" && isFinite(p.distance) && p.distance >= 0) {
      ctx.beginPath();
      ctx.arc(xOf(p.t), yOf(p.distance), 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  });

  // titik terakhir
  const last = [...pts].reverse().find((p) => typeof p.distance === "number" && isFinite(p.distance) && p.distance >= 0);
  if (last) {
    const x = xOf(last.t), y = yOf(last.distance);
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fillStyle = last.distance <= CONFIG.thresholdCm ? "#c0392b" : "#2d5487";
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

/* ============================================================
   10. MODE DEMO (data dummy)
   ============================================================ */
function startDemo() {
  stopDemo();
  // kondisi awal
  state.demo.distance = 120;
  state.demo.target = 120;
  state.demo.water = false;
  state.demo.waterUntil = 0;
  state.demo.nextWaterAt = Date.now() + 6000;

  state.demoTimer = setInterval(() => {
    const dm = state.demo;
    const now = Date.now();

    // --- jarak: random walk menuju target baru ---
    if (Math.random() < 0.12) {
      // pilih target baru: kadang dekat (bahaya), kadang jauh
      const r = Math.random();
      if (r < 0.28) dm.target = 15 + Math.random() * 33;       // bahaya: 15-48 cm
      else if (r < 0.5) dm.target = 55 + Math.random() * 70;    // 55-125 cm
      else dm.target = 120 + Math.random() * 220;               // 120-340 cm
    }
    // pendekatan eksponensial + noise
    dm.distance += (dm.target - dm.distance) * 0.16;
    dm.distance += (Math.random() - 0.5) * 4;
    dm.distance = Math.max(5, Math.min(395, dm.distance));

    // --- genangan air: event periodik ---
    if (!dm.water && now >= dm.nextWaterAt) {
      dm.water = true;
      dm.waterUntil = now + 2500 + Math.random() * 3500;
    }
    if (dm.water && now >= dm.waterUntil) {
      dm.water = false;
      dm.nextWaterAt = now + 8000 + Math.random() * 14000;
    }

    const distance = Math.round(dm.distance * 10) / 10;
    const water = dm.water;
    const danger = classify(distance, water);

    renderData({
      distance,
      water,
      danger,
      ts: Date.now(),
      source: "DEMO"
    });
  }, CONFIG.demoIntervalMs);
}

function stopDemo() {
  if (state.demoTimer) {
    clearInterval(state.demoTimer);
    state.demoTimer = null;
  }
}

/* ============================================================
   11. MODE LIVE ROS2 (rosbridge WebSocket)
   ============================================================ */
function loadRoslib() {
  return new Promise((resolve, reject) => {
    if (window.ROSLIB) return resolve(window.ROSLIB);
    const s = document.createElement("script");
    s.src = CONFIG.roslibUrl;
    s.onload = () => (window.ROSLIB ? resolve(window.ROSLIB) : reject(new Error("ROSLIB tidak termuat")));
    s.onerror = () => reject(new Error("Gagal memuat ROSLIB.js (cek koneksi internet)"));
    document.head.appendChild(s);
  });
}

async function connectROS() {
  const url = $("wsUrl").value.trim() || CONFIG.wsUrl;
  $("connState").textContent = "Menghubungkan…";
  $("connState").className = "conn-state";
  $("btnConnect").disabled = true;

  let ROSLIB;
  try {
    ROSLIB = await loadRoslib();
  } catch (err) {
    $("connState").textContent = err.message;
    $("connState").className = "conn-state err";
    $("btnConnect").disabled = false;
    alert(err.message);
    return;
  }

  disconnectROS(true); // pastikan koneksi lama ditutup

  const ros = new ROSLIB.Ros({ url });
  state.ros = ros;

  ros.on("connection", () => {
    state.connected = true;
    $("btnConnect").disabled = true;
    $("btnDisconnect").disabled = false;
    $("connState").textContent = "Terhubung ke " + url;
    $("connState").className = "conn-state on";
    renderConnection();
    // tampilkan UNKNOWN dulu sampai data pertama masuk
    if (!state.lastData || state.lastData.source !== "LIVE") {
      renderData({ distance: null, water: null, danger: DANGER.UNKNOWN, ts: Date.now(), source: "LIVE" });
    }
  });

  ros.on("error", (err) => {
    console.error("rosbridge error:", err);
    $("connState").textContent = "Gagal terhubung — periksa alamat & rosbridge";
    $("connState").className = "conn-state err";
  });

  ros.on("close", () => {
    state.connected = false;
    $("btnConnect").disabled = false;
    $("btnDisconnect").disabled = true;
    $("connState").textContent = "Terputus";
    $("connState").className = "conn-state err";
    // Koneksi putus -> UNKNOWN. TIDAK otomatis ganti ke data dummy.
    renderData({ distance: null, water: null, danger: DANGER.UNKNOWN, ts: Date.now(), source: "LIVE" });
  });

  // --- Subscribe ketiga topic ---
  const mkSub = (topic, type, cb) => {
    const sub = new ROSLIB.Topic({ ros, name: topic, messageType: type });
    sub.subscribe(cb);
    state.rosSubs.push(sub);
    return sub;
  };

  // buffer nilai terakhir per topik, digabung jadi satu render
  const live = { distance: null, water: null, danger: null, gotDist: false, gotWater: false };

  const flush = () => {
    if (!state.connected) return;
    // danger_level dari ROS2 dipakai bila ada; jika belum, hitung lokal
    const danger = live.danger || classify(live.distance, live.water);
    renderData({
      distance: live.gotDist ? live.distance : null,
      water: live.gotWater ? live.water : null,
      danger,
      ts: Date.now(),
      source: "LIVE"
    });
  };

  mkSub(CONFIG.topics.distance, "std_msgs/msg/Float32", (msg) => {
    live.distance = (typeof msg.data === "number") ? msg.data : null;
    live.gotDist = true;
    flush();
  });

  mkSub(CONFIG.topics.water, "std_msgs/msg/Bool", (msg) => {
    live.water = (typeof msg.data === "boolean") ? msg.data : null;
    live.gotWater = true;
    flush();
  });

  mkSub(CONFIG.topics.danger, "std_msgs/msg/String", (msg) => {
    const v = String(msg.data || "").trim().toUpperCase();
    live.danger = Object.values(DANGER).includes(v) ? v : DANGER.UNKNOWN;
    flush();
  });
}

function disconnectROS(silent) {
  state.rosSubs.forEach((s) => { try { s.unsubscribe(); } catch (e) { /* abaikan */ } });
  state.rosSubs = [];
  if (state.ros) {
    try { state.ros.close(); } catch (e) { /* abaikan */ }
    state.ros = null;
  }
  state.connected = false;
  if (!silent) {
    $("btnConnect").disabled = false;
    $("btnDisconnect").disabled = true;
    $("connState").textContent = "Terputus";
    $("connState").className = "conn-state";
    renderConnection();
    renderData({ distance: null, water: null, danger: DANGER.UNKNOWN, ts: Date.now(), source: "LIVE" });
  }
}

/* ============================================================
   12. PERGANTIAN MODE
   ============================================================ */
function setMode(mode) {
  if (state.mode === mode) return;
  state.mode = mode;

  $("btnModeDemo").classList.toggle("active", mode === "demo");
  $("btnModeLive").classList.toggle("active", mode === "live");
  $("btnModeDemo").setAttribute("aria-selected", mode === "demo");
  $("btnModeLive").setAttribute("aria-selected", mode === "live");

  if (mode === "demo") {
    disconnectROS(true);
    state.prevDanger = null;   // reset event agar kondisi demo tercatat sebagai event baru
    startDemo();
  } else {
    stopDemo();
    state.prevDanger = null;
    renderData({ distance: null, water: null, danger: DANGER.UNKNOWN, ts: Date.now(), source: "LIVE" });
  }
  renderConnection();
}

/* ============================================================
   13. INISIALISASI
   ============================================================ */
function init() {
  initNav();

  // tombol mode
  $("btnModeDemo").addEventListener("click", () => setMode("demo"));
  $("btnModeLive").addEventListener("click", () => setMode("live"));

  // koneksi
  $("btnConnect").addEventListener("click", connectROS);
  $("btnDisconnect").addEventListener("click", () => disconnectROS(false));

  // riwayat
  $("btnExport").addEventListener("click", exportCSV);
  $("btnReset").addEventListener("click", resetHistory);

  // resize grafik
  let rTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(rTimer);
    rTimer = setTimeout(drawChart, 120);
  });

  // mode awal: DEMO (bisa langsung jalan tanpa ROS2/hardware)
  renderConnection();
  renderHistory();
  drawChart();
  startDemo();
}

document.addEventListener("DOMContentLoaded", init);
