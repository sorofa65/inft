// চাকার ভেতরে উল্টাপাল্টা/এলোমেলোভাবে দেখানোর জন্য মূল ১৬টি দল
const BASE_TEAMS = [
  "চার বন্ধু ফুটবল একাদশ",
  "গণপদ্দী ফুটবল একাদশ",
  "সূর্যদী পৌনে তিনানি পাড়া সমাজকল্যাণ ক্লাব",
  "ভেক্সর এফ সি",
  "সূর্যদ্দী সেঞ্চুরি স্পোর্টিং ক্লাব",
  "কামারিয়া স্পোর্টিং ক্লাব",
  "তিন বন্ধু ফুটবল একাদশ",
  "কামারবাড়ি ইয়াংস্টার স্পোর্টিং ক্লাব",
  "শেরপুর জেলা প্রশিক্ষণ কেন্দ্র",
  "ইউনাইটেড অ্যাথলেটিক স্পোর্টিং ক্লাব",
  "ইমামবাড়ী চৌরাস্তা ফুটবল একাদশ",
  "ফরেন একাদশ",
  "ইমরান ফুটবল একাদশ",
  "পাকুরিয়া বাধাভেদারিয়া ফুটবল একাদশ",
  "কানাশখোলা ভিক্টোরিয়া ক্লাব",
  "বিশ্ব বাজার সমাজ কল্যাণ ক্লাব"
];

// ড্র এবং ব্র্যাকেটে যে ক্রমে দলগুলো উঠবে (১–৮ গ্রুপ A, ৯–১৬ গ্রুপ B)
const DRAW_ORDER = [
  "কামারিয়া স্পোর্টিং ক্লাব",
  "পাকুরিয়া বাধাভেদারিয়া ফুটবল একাদশ",
  "সূর্যদী পৌনে তিনানি পাড়া সমাজকল্যাণ ক্লাব",
  "চার বন্ধু ফুটবল একাদশ",
  "তিন বন্ধু ফুটবল একাদশ",
  "গণপদ্দী ফুটবল একাদশ",
  "শেরপুর জেলা প্রশিক্ষণ কেন্দ্র",
  "বিশ্ব বাজার সমাজ কল্যাণ ক্লাব",
  "কামারবাড়ি ইয়াংস্টার স্পোর্টিং ক্লাব",
  "ভেক্সর এফ সি",
  "ইমরান ফুটবল একাদশ",
  "ফরেন একাদশ",
  "সূর্যদ্দী সেঞ্চুরি স্পোটিং ক্লাব",
  "কানাশখোলা ভিক্টোরিয়া ক্লাব",
  "ইমামবাড়ী চৌরাস্তা ফুটবল একাদশ",
  "ইউনাইটেড অ্যাথলেটিক স্পোর্টিং ক্লাব"
];

const COL = ["#1e90ff","#ff8a00","#00c6a2","#e52421","#a8147a","#f4b400","#0e4fa3","#2e9e3e"];
const cv = document.getElementById('c');
const x = cv.getContext('2d');
const S = 800, R = 380;

// চাকার স্লাইসগুলোকে উল্টাপাল্টা ক্রমে সাজানোর ফাংশন (শুধু চাকার ভিজ্যুয়ালের জন্য)
function shuffleArray(arr) {
  const copy = [...arr];
  const buf = new Uint32Array(1);
  for (let i = copy.length - 1; i > 0; i--) {
    crypto.getRandomValues(buf);
    const j = buf[0] % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// rem = চাকায় অবশিষ্ট থাকা দলের নামের অ্যারে (উল্টাপাল্টা ক্রমে)
let rem = shuffleArray(BASE_TEAMS);
let done = [];
let ang = 0;
let busy = false;
let lastTickSlice = -1;
let audioCtx = null;

// --- স্পিন সাউন্ড ইফেক্ট (Web Audio API) ---
function getAudioCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTickSound() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(920, now);
  osc.frequency.exponentialRampToValueAtTime(240, now + 0.045);

  gain.gain.setValueAtTime(0.16, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.05);
}

function playWinSound() {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    const start = ctx.currentTime + idx * 0.085;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.14, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.24);
  });
}

function checkPointerTick() {
  const n = rem.length;
  if (!n) return;
  const s = (2 * Math.PI) / n;
  const rel = (((-Math.PI / 2 - ang) % (2 * Math.PI)) + (2 * Math.PI)) % (2 * Math.PI);
  const idx = Math.floor(rel / s) % n;
  if (idx !== lastTickSlice) {
    lastTickSlice = idx;
    playTickSound();
  }
}

function draw() {
  x.clearRect(0, 0, S, S);
  const n = rem.length;
  const s = (2 * Math.PI) / n;
  if (!n) {
    x.fillStyle = '#fff';
    x.font = '700 40px Hind Siliguri';
    x.textAlign = 'center';
    x.fillText('ড্র সম্পন্ন!', S / 2, S / 2);
    return;
  }

  x.save();
  x.translate(S / 2, S / 2);
  x.rotate(ang);

  rem.forEach((teamName, i) => {
    const colorIdx = BASE_TEAMS.indexOf(teamName);
    x.beginPath();
    x.moveTo(0, 0);
    x.arc(0, 0, R, i * s, (i + 1) * s);
    x.closePath();
    x.fillStyle = COL[(colorIdx >= 0 ? colorIdx : i) % COL.length];
    x.fill();
    x.lineWidth = 4;
    x.strokeStyle = '#fff';
    x.stroke();

    x.save();
    x.rotate(i * s + s / 2);
    x.fillStyle = '#fff';
    x.textAlign = 'right';
    x.textBaseline = 'middle';
    let fs = Math.min(26, Math.max(15, s * R * 0.3));
    x.font = '700 ' + fs + 'px Hind Siliguri';
    let t = teamName;
    while (x.measureText(t).width > R - 95 && fs > 11) {
      fs--;
      x.font = '700 ' + fs + 'px Hind Siliguri';
    }
    if (x.measureText(t).width > R - 95) {
      while (x.measureText(t + '…').width > R - 95) t = t.slice(0, -1);
      t += '…';
    }
    x.shadowColor = '#0008';
    x.shadowBlur = 4;
    x.fillText(t, R - 22, 0);
    x.restore();
  });

  x.restore();

  x.beginPath();
  x.arc(S / 2, S / 2, R + 8, 0, 7);
  x.lineWidth = 16;
  x.strokeStyle = '#f4d000';
  x.stroke();

  x.beginPath();
  x.arc(S / 2, S / 2, 48, 0, 7);
  x.fillStyle = '#071a45';
  x.fill();
  x.lineWidth = 6;
  x.strokeStyle = '#f4d000';
  x.stroke();

  x.fillStyle = '#f4d000';
  x.font = '800 24px Poppins';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText('INFT', S / 2, S / 2);
}

function list() {
  document.getElementById('n').textContent = done.length;
  document.getElementById('l').innerHTML = DRAW_ORDER.map((_, k) => {
    const g = k < 8 ? 'a' : 'b';
    const h = (k === 0 || k === 8) ? `<li class="gh ${g}">গ্রুপ ${g.toUpperCase()}</li>` : '';
    return h + (done[k] !== undefined
      ? `<li class="${g}"><i>${k + 1}</i>${done[k]}</li>`
      : `<li class="e"><i>${k + 1}</i>—</li>`);
  }).join('');
  document.getElementById('sp').disabled = busy || !rem.length;
  renderBr();
}

function spin() {
  if (busy || !rem.length) return;
  getAudioCtx();
  busy = true;
  list();

  // পরবর্তী যে দলটি DRAW_ORDER অনুযায়ী উঠবে
  const nextTeamName = DRAW_ORDER[done.length];
  // চাকায় (rem অ্যারেতে) ওই দলটি কোন স্লাইসে আছে তা খুঁজে বের করা
  const w = rem.indexOf(nextTeamName);
  if (w === -1) {
    busy = false;
    return;
  }

  const n = rem.length;
  const s = (2 * Math.PI) / n;
  // তীর ঠিক স্লাইসের মাঝখানে গিয়ে পড়বে (অফসেট সামান্য -0.15 থেকে +0.15 স্লাইসের ভেতর রাখা হয়েছে যাতে স্লাইস বর্ডারে না পড়ে)
  const jit = ((done.length % 3) - 1) * (s * 0.08);
  const target = -Math.PI / 2 - (w * s + s / 2 + jit);
  const cur = ((ang % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  let d = ((target - cur) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
  d += 2 * Math.PI * 6;

  const a0 = ang;
  const t0 = performance.now();
  const dur = 5400;
  lastTickSlice = -1;

  function f(t) {
    const p = Math.min(1, (t - t0) / dur);
    const e = 1 - Math.pow(1 - p, 4);
    ang = a0 + d * e;
    draw();
    checkPointerTick();

    if (p < 1) {
      requestAnimationFrame(f);
    } else {
      // নির্বাচিত দলটি চাকা থেকে মুছে ফেলা (splice) এবং ড্র লিস্ট ও ব্র্যাকেটে যোগ করা
      rem.splice(w, 1);
      done.push(nextTeamName);
      // পরবর্তী বাকি দলগুলোর স্লাইস ঠিকভাবে পয়েন্টারের সাথে মিলে যাওয়ার জন্য ang আপডেট
      ang = 0;
      busy = false;
      list();
      draw();
      playWinSound();
      show(nextTeamName);
      autoSend();
    }
  }

  requestAnimationFrame(f);
}

function show(teamName) {
  document.getElementById('k').innerHTML = 'ড্র নম্বর ' + done.length + '<br><span class="gt">গ্রুপ ' + (done.length <= 8 ? 'A' : 'B') + '</span>';
  document.getElementById('w').textContent = teamName;
  document.getElementById('m').classList.add('on');
}

document.getElementById('ok').onclick = () => document.getElementById('m').classList.remove('on');
document.getElementById('sp').onclick = spin;
document.getElementById('rs').onclick = () => {
  if (busy) return;
  if (done.length && !confirm('সব ড্র মুছে নতুন করে শুরু করবেন?')) return;
  rem = shuffleArray(BASE_TEAMS);
  done = [];
  ang = 0;
  lastTickSlice = -1;
  draw();
  list();
};

const LG = 'assets/logo_color.png';
function fitBr() {
  const w = document.getElementById('bw');
  const b = document.getElementById('br');
  b.style.zoom = Math.max(0.42, Math.min(1, (w.clientWidth - 20) / 1800));
}
addEventListener('resize', fitBr);

function renderBr() {
  const W = 1800, Y0 = 130, DY = 100, tx = 30, tw = 310, s2 = 385, s3 = 525, s4 = 665, sw = 92;
  let ln = '', o = '';
  const L = (a, b, c, d, k) => {
    ln += `<line x1='${a}' y1='${b}' x2='${c}' y2='${d}' stroke='${k}' stroke-width='5' stroke-linecap='round'/>`;
  };

  function side(off, left, cls, k, pre) {
    const m = v => left ? v : W - v;
    const bx = (v, w) => left ? v : W - v - w;
    const ys = [0, 1, 2, 3, 4, 5, 6, 7].map(i => Y0 + i * DY);

    ys.forEach((y, i) => {
      const di = off + i;
      const teamName = done[di];
      const f = teamName !== undefined;
      o += `<div class='bt ${cls}${i % 2 ? ' alt' : ''}${f ? '' : ' em'}${f && di === done.length - 1 ? ' nw' : ''}' style='left:${bx(tx, tw)}px;top:${y - 31}px'><u>${di + 1}</u>${f ? teamName : 'ড্র বাকি'}</div>`;
    });

    const r2 = [];
    for (let p = 0; p < 4; p++) {
      const a = ys[2 * p], b = ys[2 * p + 1], y = (a + b) / 2;
      r2.push(y);
      const xe = m(tx + tw), xv = m(s2 - 22), xs = m(s2);
      L(xe, a, xv, a, k); L(xe, b, xv, b, k); L(xv, a, xv, b, k); L(xv, y, xs, y, k);
      o += `<div class='bsl' style='left:${bx(s2, sw)}px;top:${y - 22}px'>?</div><div class='bm' style='left:${bx(s2, sw)}px;top:${y + 24}px'>ম্যাচ ${pre}${p + 1}</div>`;
    }

    const r3 = [];
    for (let q = 0; q < 2; q++) {
      const a = r2[2 * q], b = r2[2 * q + 1], y = (a + b) / 2;
      r3.push(y);
      const xe = m(s2 + sw), xv = m(s3 - 22), xs = m(s3);
      L(xe, a, xv, a, k); L(xe, b, xv, b, k); L(xv, a, xv, b, k); L(xv, y, xs, y, k);
      o += `<div class='bsl' style='left:${bx(s3, sw)}px;top:${y - 22}px'>?</div><div class='bm' style='left:${bx(s3, sw)}px;top:${y + 24}px'>সেমি ${pre}${q + 1}</div>`;
    }

    const a = r3[0], b = r3[1], y = (a + b) / 2, xe = m(s3 + sw), xv = m(s4 - 22), xs = m(s4);
    L(xe, a, xv, a, k); L(xe, b, xv, b, k); L(xv, a, xv, b, k); L(xv, y, xs, y, k);
    o += `<div class='bsl w' style='left:${bx(s4, 104)}px;top:${y - 26}px'>★</div><div class='bm' style='left:${bx(s4, 104)}px;top:${y + 30}px;width:104px;color:#f4d000'>গ্রুপ ${pre} চ্যাম্প</div>`;
    return { y, edge: m(s4 + 104) };
  }

  const A = side(0, true, 'A', '#4db8ff', 'A');
  const B = side(8, false, 'B', '#ffa04d', 'B');
  L(A.edge, A.y, 810, A.y, '#f4d000');
  L(B.edge, B.y, 990, B.y, '#f4d000');

  const HT = `<svg width='1800' height='880'>${ln}</svg>${o}<div class='rb a' style='left:30px;top:20px'>গ্রুপ A</div><div class='rb b' style='left:1440px;top:20px'>গ্রুপ B</div><img class='bl' src='${LG}'><div class='bf t' style='top:${A.y - 92}px'>🏆 ফাইনাল</div><div class='bf x' style='top:${A.y - 40}px'>A ⚔ B</div><div class='bf c' style='top:${A.y + 60}px'>🏆<small>চ্যাম্পিয়ন</small></div>`;
  document.getElementById('br').innerHTML = HT;
  document.getElementById('cb').innerHTML = HT;
  fitBr();
}

const $ = id => document.getElementById(id);
try { $('pw').value = sessionStorage.getItem('inftpw') || ''; } catch (e) {}
$('pw').oninput = () => { try { sessionStorage.setItem('inftpw', $('pw').value); } catch (e) {} };

function capt(fin) {
  if (fin) {
    let s = '🏆 INFT Season 3 – ড্র সম্পন্ন!\n';
    ['A', 'B'].forEach((g, k) => {
      s += `\n📌 গ্রুপ ${g}\n`;
      for (let i = 0; i < 8; i++) {
        const teamName = done[k * 8 + i];
        if (teamName !== undefined) s += `${i + 1}. ${teamName}\n`;
      }
    });
    return s;
  }
  const n = done.length;
  return `🎡 INFT Season 3 – ড্র #${n}\n✅ ${done[n - 1]}\n➡️ গ্রুপ ${n <= 8 ? 'A' : 'B'}`;
}

async function send(fin) {
  const st = $('tgs');
  const pw = $('pw').value;
  if (!done.length) { st.textContent = 'আগে অন্তত একবার স্পিন করুন।'; return; }
  if (!pw) { st.textContent = '🔑 Admin পাসওয়ার্ড দিন, তবেই Telegram-এ যাবে।'; return; }
  st.textContent = '⏳ ছবি তৈরি হচ্ছে…';

  try {
    await document.fonts.ready;
    const c = await html2canvas($('cap'), { scale: 1, backgroundColor: '#071a45', useCORS: true, logging: false });
    const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.92));
    const f = new FormData();
    f.set('pw', pw);
    f.set('caption', capt(fin));
    if (fin) f.set('doc', '1');
    f.set('image', blob, 'inft-draw.jpg');

    st.textContent = '📤 Telegram-এ পাঠানো হচ্ছে…';
    const r = await fetch('/api/draw', { method: 'POST', body: f });
    const j = await r.json().catch(() => ({}));
    st.textContent = r.ok && j.ok ? '✅ Telegram-এ গেছে' : '❌ ' + (r.status === 401 ? 'পাসওয়ার্ড ভুল' : (j.error || 'পাঠানো যায়নি'));
  } catch (e) {
    st.textContent = '❌ সমস্যা: ' + e.message;
  }
}

function autoSend() {
  if (done.length === 16) send(true);
  else if ($('auto').checked) send(false);
}

$('tgb').onclick = () => send(done.length === 16);

Promise.all([
  document.fonts.load('700 20px "Hind Siliguri"'),
  document.fonts.load('800 20px Poppins')
]).catch(() => {}).then(() => {
  draw();
  list();
});
