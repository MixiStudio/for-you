// Elegant initial blur veil reveal on page open
window.addEventListener('DOMContentLoaded', () => {
  requestAnimationFrame(() => {
    setTimeout(() => {
      const veil = document.getElementById('intro-blur-veil');
      if (veil) {
        veil.classList.add('revealed');
        setTimeout(() => { veil.style.display = 'none'; }, 1350);
      }
    }, 120);
  });
});

// Floating romantic particles
const particlesLayer = document.getElementById('particles-layer');
const symbols = ['♥', '✦', '❀', '·'];
for (let i = 0; i < 18; i++) {
  const el = document.createElement('span');
  el.className = 'particle';
  el.textContent = symbols[i % symbols.length];
  el.style.left = Math.random() * 100 + 'vw';
  el.style.fontSize = (10 + Math.random() * 14) + 'px';
  el.style.color = i % 2 === 0 ? '#f0d78c' : '#f48fb1';
  el.style.animationDuration = (9 + Math.random() * 10) + 's';
  el.style.animationDelay = (Math.random() * 8) + 's';
  particlesLayer.appendChild(el);
}

// Envelope Open Animation & Smooth 3D Mouse Parallax
const envelopeScene = document.getElementById('envelope-scene');
const envelopeBreathe = document.getElementById('envelope-breathe');
const envelopeTrigger = document.getElementById('envelope-trigger');
const envelopeHeader = document.getElementById('envelope-header');
const btnToStory = document.getElementById('btn-to-story');
const tapHint = document.getElementById('tap-hint');
let isEnvelopeOpened = false;

envelopeTrigger.addEventListener('mousemove', (e) => {
  if (isEnvelopeOpened) return;
  const rect = envelopeTrigger.getBoundingClientRect();
  const dx = (e.clientX - rect.left) / rect.width - 0.5;
  const dy = (e.clientY - rect.top) / rect.height - 0.5;
  envelopeTrigger.style.transform = `rotateY(${dx * 14}deg) rotateX(${-dy * 12}deg) translateY(-6px) scale(1.02)`;
});

envelopeTrigger.addEventListener('mouseleave', () => {
  envelopeTrigger.style.transform = '';
});

function spawnEnvelopeFlowers() {
  const rect = envelopeTrigger.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height * 0.42;
  const flowers = ['🌸', '🌺', '🌷', '🌼', '💮', '🌹', '🪷'];

  for (let i = 0; i < 34; i++) {
    const el = document.createElement('span');
    el.className = 'flower-burst-particle';
    el.textContent = flowers[i % flowers.length];
    el.style.left = originX + 'px';
    el.style.top = originY + 'px';
    el.style.fontSize = (18 + Math.random() * 18) + 'px';
    document.body.appendChild(el);

    // Spread left, right, and upward out of the envelope
    const angle = -Math.PI + Math.random() * Math.PI * 1.15 - 0.08;
    const distance = 110 + Math.random() * 220;
    const tx = Math.cos(angle) * distance + (Math.random() - 0.5) * 60;
    const tyPeak = Math.sin(angle) * distance - 40 - Math.random() * 80;
    const tyEnd = tyPeak + 90 + Math.random() * 70;
    const rot = (Math.random() - 0.5) * 320;
    const delay = Math.random() * 260;
    const duration = 1500 + Math.random() * 900;

    const anim = el.animate([
      { transform: 'translate(-50%, -50%) scale(0.15) rotate(0deg)', opacity: 0 },
      { transform: `translate(calc(-50% + ${tx * 0.65}px), calc(-50% + ${tyPeak}px)) scale(1.2) rotate(${rot * 0.6}deg)`, opacity: 1, offset: 0.42 },
      { transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${tyEnd}px)) scale(0.85) rotate(${rot}deg)`, opacity: 0 }
    ], {
      duration: duration,
      delay: delay,
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
      fill: 'forwards'
    });
    anim.onfinish = () => el.remove();
  }
}

function openEnvelope() {
  if (isEnvelopeOpened) return;
  isEnvelopeOpened = true;
  envelopeTrigger.style.transform = '';
  envelopeBreathe.classList.remove('breathe-idle');
  envelopeScene.classList.add('is-opened');
  envelopeTrigger.classList.add('opened');
  envelopeHeader.style.opacity = '0.65';
  envelopeHeader.style.transform = 'translateY(-16px)';
  tapHint.style.opacity = '0';
  setTimeout(() => { tapHint.style.display = 'none'; }, 400);

  setTimeout(() => {
    spawnEnvelopeFlowers();
  }, 180);

  setTimeout(() => {
    document.getElementById('env-polaroid-left')?.classList.add('show-left');
    document.getElementById('env-polaroid-right')?.classList.add('show-right');
  }, 280);

  setTimeout(() => {
    btnToStory.classList.remove('hidden');
    requestAnimationFrame(() => {
      btnToStory.classList.remove('opacity-0', 'translate-y-4');
    });

  }, 750);
}

envelopeTrigger.addEventListener('click', openEnvelope);
envelopeTrigger.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') openEnvelope(); });
btnToStory.addEventListener('click', () => goToStage('stage-story'));

// Smooth Stage Navigation + Scroll Reveal + Typewriter on Chapter 2
let letterTyped = false;
function runLetterTypewriter(customText) {
  const el = document.getElementById('letter-body-display');
  if (!el) return;
  const fullText = (customText || el.dataset.fullText || el.textContent).trim();
  el.dataset.fullText = fullText;
  el.textContent = '';
  let i = 0;
  clearInterval(window._typeTimer);
  window._typeTimer = setInterval(() => {
    el.textContent += fullText.charAt(i);
    i++;
    if (i >= fullText.length) clearInterval(window._typeTimer);
  }, 16);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      if (entry.target.id === 'chapter-moment' && !letterTyped) {
        letterTyped = true;
        runLetterTypewriter();
      }
    }
  });
}, { threshold: 0.1 });

function goToStage(targetId) {
  const stages = document.querySelectorAll('.stage');
  stages.forEach(s => {
    if (s.classList.contains('active')) {
      s.classList.remove('visible');
      setTimeout(() => s.classList.remove('active'), 550);
    }
  });
  setTimeout(() => {
    const next = document.getElementById(targetId);
    if (!next) return;
    next.classList.add('active');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        next.classList.add('visible');
        if (targetId === 'stage-story') {
          document.querySelectorAll('.story-section').forEach(sec => observer.observe(sec));
        }
      });
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 560);
}

function replayEnvelope() {
  isEnvelopeOpened = false;
  envelopeScene.classList.remove('is-opened');
  envelopeTrigger.classList.remove('opened');
  envelopeBreathe.classList.add('breathe-idle');
  envelopeHeader.style.opacity = '';
  envelopeHeader.style.transform = '';
  document.getElementById('env-polaroid-left')?.classList.remove('show-left');
  document.getElementById('env-polaroid-right')?.classList.remove('show-right');
  tapHint.style.display = 'block';
  tapHint.style.opacity = '1';
  btnToStory.classList.add('hidden', 'opacity-0', 'translate-y-4');
  document.querySelectorAll('.story-section').forEach(sec => sec.classList.remove('in-view'));
  goToStage('stage-envelope');
}

// In-Place 3D Flip for Our Journey Polaroids
function toggleJourneyCard(cardEl) {
  const inner = cardEl?.querySelector('.flip-card-inner');
  if (inner) inner.classList.toggle('is-flipped');
}

// Flipbook Pages with Smooth Fade
const flipPages = [
  {
    tag: 'Page 1 of 3',
    title: 'things that make you, you',
    lines: [
      '♥ hal random yang kamuuu lakuinn',
      '♥ senyumannya kamuuu',
      '♥ candaannyaa kamuu',
      '♥ yapping dan bawelnya kamu',
      '♥ perhatiannya kamu ke akuu'
    ]
  },
  {
    tag: 'Page 2 of 3',
    title: 'today is about you',
    lines: [
      '✦ suara kamuu yang selalu kamu anggap aneh itu',
      '✦ mengeluh panas waktu lagi sama akuu',
      '✦ mengeluh pegel disaat lagu bareng akuu',
      '✦ beliauu suka banget make up',
      '✦ beliau suka mengeyel',
      "✦ beliau suka di panggil 'plinses'",
      '✦ masi banyaa lagi, kalo di cantumin disini bisa bisa malah jadi skripsi'
    ]
  },
  {
    tag: 'Page 3 of 3',
    title: 'for you new chapter',
    lines: [
      '❀ lebih sayangg lagi sama akuu',
      '❀ lebih sabal lagi sama aku',
      '❀ kurang kurangin gengsinyaa',
      '❀ kurangin juga mengeyel ngeyelnyaa itu yaa shiball',
      '❀ perbaiki yang kurang dan pertahanin yang udaa perfect',
      '❀ semoga kamu bisa beliin aku bergendi nanti AAMIIN YAALLAH (becanda seng, kalo beneran juga gapapa) hehe'
    ]
  }
];
let currentFlip = 0;

function changeFlipPage(dir) {
  const body = document.getElementById('flip-page-body');
  const turnClass = dir > 0 ? 'turning-next' : 'turning-prev';
  body.classList.add(turnClass);
  setTimeout(() => {
    currentFlip = (currentFlip + dir + flipPages.length) % flipPages.length;
    const page = flipPages[currentFlip];
    document.getElementById('flip-page-tag').textContent = page.tag;
    document.getElementById('flip-left-title').textContent = page.title;
    document.getElementById('flip-left-content').innerHTML = page.lines.map(l => `<p>${l}</p>`).join('');
    body.classList.remove(turnClass);
  }, 320);
}

// Guestbook Replies
let savedReplies = [];
try {
  savedReplies = JSON.parse(localStorage.getItem('romantic_replies_v1') || '[]');
} catch (e) { savedReplies = []; }

function renderReplies() {
  const list = document.getElementById('replies-list');
  if (!savedReplies.length) {
    list.innerHTML = '<p class="text-xs font-serif-editorial italic text-center text-[#7a2835]/80">Belum ada balasan. Jadilah yang pertama menulis!</p>';
    return;
  }
  list.innerHTML = savedReplies.map(r => `
    <div class="p-4 rounded-xl bg-[#f3ead8]/80 border border-[#d4af37]/40">
      <p class="font-serif-editorial italic text-sm text-[#4a0817] leading-relaxed">"${r.text}"</p>
      <span class="block text-[10px] uppercase tracking-[0.15em] text-[#8b1226] font-medium mt-2">${String(r.date).toUpperCase()}</span>
    </div>
  `).join('');
}
renderReplies();

function submitReply(e) {
  e.preventDefault();
  const input = document.getElementById('reply-input');
  const val = input.value.trim();
  if (!val) return;
  savedReplies.unshift({ text: val, date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) });
  try { localStorage.setItem('romantic_replies_v1', JSON.stringify(savedReplies)); } catch (err) {}
  input.value = '';
  renderReplies();
  if (window.confetti) {
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 }, colors: ['#8b1226', '#d4af37', '#f6efe4'] });
  }
}

// Romantic Web Audio Music Box Synthesizer + Embedded MP3 Playlist
let audioCtx = null;
let isPlaying = false;
let audioTimer = null;
let currentTrackIdx = 0;
const mp3Audio = new Audio();
mp3Audio.loop = true;

const tracks = [
  { type: 'audio', title: 'Keep You Safe', note: 'Lagu Pilihan Spesial — Keep You Safe', src: 'assets/audio/keep-you-safe.mp3' },
  { type: 'audio', title: 'Risk It All', note: 'Lagu Pilihan Spesial — Risk It All', src: 'assets/audio/risk-it-all.mp3' }
];

function playNote(freq) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.4);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 1.45);
}

function updateAudioUI() {
  document.querySelectorAll('.audio-btn-text').forEach(el => el.textContent = isPlaying ? 'Jeda Musik' : 'Play Musik');
  const playIcon = document.getElementById('playlist-play-icon');
  const playText = document.getElementById('playlist-play-text');
  const statusText = document.getElementById('playlist-status-text');
  if (playIcon) playIcon.textContent = isPlaying ? '❚❚' : '▶';
  if (playText) playText.textContent = isPlaying ? 'Jeda Melodi' : 'Putar Melodi';
  if (statusText) statusText.textContent = isPlaying ? 'Sedang diputar' : 'Siap diputar';
  const vinyl = document.getElementById('playlist-vinyl');
  if (vinyl) {
    if (isPlaying) vinyl.classList.remove('vinyl-paused');
    else vinyl.classList.add('vinyl-paused');
  }
  const arm = document.getElementById('playlist-tonearm');
  if (arm) {
    arm.style.transform = isPlaying ? 'rotate(8deg)' : 'rotate(0deg)';
  }
}

function stopCurrentPlayback() {
  clearInterval(audioTimer);
  audioTimer = null;
  mp3Audio.pause();
}

function startCurrentPlayback() {
  const track = tracks[currentTrackIdx];
  stopCurrentPlayback();
  if (track.type === 'audio') {
    if (mp3Audio.src !== track.src) {
      mp3Audio.src = track.src;
      mp3Audio.currentTime = 0;
    }
    mp3Audio.play().catch(() => {});
  } else {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    let step = 0;
    const seq = track.notes;
    playNote(seq[step % seq.length]);
    audioTimer = setInterval(() => {
      step++;
      const activeSeq = tracks[currentTrackIdx].notes;
      playNote(activeSeq[step % activeSeq.length]);
    }, 550);
  }
}

function toggleGlobalAudio() {
  isPlaying = !isPlaying;
  if (isPlaying) {
    startCurrentPlayback();
  } else {
    stopCurrentPlayback();
  }
  updateAudioUI();
}

function selectTrack(idx) {
  const isDifferent = currentTrackIdx !== idx;
  currentTrackIdx = idx;
  document.getElementById('current-track-title').textContent = tracks[idx].title;
  document.getElementById('current-track-note').textContent = tracks[idx].note;
  document.querySelectorAll('.track-pill').forEach((btn, i) => {
    if (i === idx) {
      btn.className = 'track-pill w-full py-2 px-5 rounded-full text-sm font-serif-editorial transition border bg-[#4a0817] text-[#f6efe4] border-[#4a0817] shadow-md';
    } else {
      btn.className = 'track-pill w-full py-2 px-5 rounded-full text-sm font-serif-editorial transition border bg-[#faf4e8] text-[#4a0817] border-[#d4af37] hover:bg-[#f4ebd9]';
    }
  });
  if (isDifferent && tracks[idx].type === 'audio') {
    mp3Audio.currentTime = 0;
  }
  isPlaying = true;
  startCurrentPlayback();
  updateAudioUI();
}

// Customize Modal
const customizeModal = document.getElementById('customize-modal');

function closeCustomize() {
  customizeModal.classList.remove('open');
  setTimeout(() => {
    customizeModal.classList.add('hidden');
    customizeModal.classList.remove('flex');
  }, 300);
}

function saveCustomize() {
  const partner = document.getElementById('input-partner').value.trim() || 'Naisylaaa';
  const occasion = document.getElementById('input-occasion').value.trim() || 'spesial gift for you';
  const date = document.getElementById('input-date').value.trim() || '28 oktober';
  const letter = document.getElementById('input-letter').value.trim();

  document.querySelectorAll('[data-bind="partnerName"]').forEach(el => el.textContent = partner);
  document.querySelectorAll('[data-bind="occasionTitle"]').forEach(el => el.textContent = occasion);
  document.querySelectorAll('[data-bind="specialDate"]').forEach(el => el.textContent = date);
  const startInput = document.getElementById('input-start-date')?.value;
  if (startInput) {
    relationshipStart = new Date(startInput + 'T00:00:00');
    updateRelationshipTimer();
  }
  if (letter) {
    const el = document.getElementById('letter-body-display');
    el.dataset.fullText = letter;
    el.textContent = letter;
  }
  closeCustomize();
}

// Gold Dust Cursor Trail (throttled & node-capped for smooth scroll)
let lastDust = 0;
let activeDustCount = 0;
function spawnDust(x, y) {
  if (activeDustCount >= 14) return;
  const now = performance.now();
  if (now - lastDust < 65) return;
  lastDust = now;
  activeDustCount++;
  const d = document.createElement('span');
  d.className = 'gold-dust';
  d.style.left = x + 'px';
  d.style.top = y + 'px';
  document.body.appendChild(d);
  setTimeout(() => {
    d.remove();
    activeDustCount = Math.max(0, activeDustCount - 1);
  }, 850);
}
window.addEventListener('mousemove', (e) => spawnDust(e.clientX, e.clientY), { passive: true });
window.addEventListener('touchmove', (e) => {
  if (e.touches[0]) spawnDust(e.touches[0].clientX, e.touches[0].clientY);
}, { passive: true });

// Live Relationship Timer
let relationshipStart = new Date('2025-05-28T00:00:00');
function updateRelationshipTimer() {
  const now = new Date();
  let diff = Math.max(0, now - relationshipStart);
  const totalSecs = Math.floor(diff / 1000);
  const secs = totalSecs % 60;
  const mins = Math.floor(totalSecs / 60) % 60;
  const hours = Math.floor(totalSecs / 3600) % 24;
  const totalDays = Math.floor(totalSecs / 86400);
  const years = Math.floor(totalDays / 365);
  const months = Math.floor((totalDays % 365) / 30);
  const days = (totalDays % 365) % 30;

  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt('timer-years', years);
  setTxt('timer-months', months);
  setTxt('timer-days', days);
  setTxt('timer-hours', String(hours).padStart(2, '0'));
  setTxt('timer-mins', String(mins).padStart(2, '0'));
  setTxt('timer-secs', String(secs).padStart(2, '0'));
}
updateRelationshipTimer();
setInterval(updateRelationshipTimer, 1000);

// Virtual Hug / Kirim Kangen Counter
let hugCount = 0;
try { hugCount = parseInt(localStorage.getItem('romantic_hug_count_v1') || '0', 10) || 0; } catch (e) {}
function renderHugCount() {
  const badge = document.getElementById('hug-count-badge');
  if (badge) badge.textContent = hugCount;
}
renderHugCount();

function sendVirtualHug() {
  hugCount++;
  try { localStorage.setItem('romantic_hug_count_v1', String(hugCount)); } catch (e) {}
  renderHugCount();
  if (window.confetti) {
    confetti({ particleCount: 35, spread: 70, origin: { y: 0.55 }, colors: ['#f48fb1', '#d4af37', '#8b1226'] });
  }
}

// Random Love Reason Generator
const loveReasons = [
  "cz u're a perfect, sweet, pretty girl i've ever met babee",
  "cz u're have a good and warm heart, that's makes me feel comfortable when i by ur side",
  "karena kamuu adalah wanita terbaikkkk di dunia dan di klapanunggal hehe",
  "dan masih banyak lagi alasan yang bikin aku sayangggg banget sama kamu, and kamu pantas mendapatkan kasih sayang yang besar dari akuu"
];
let lastReasonIdx = -1;
function showRandomReason() {
  const box = document.getElementById('love-reason-box');
  let idx = Math.floor(Math.random() * loveReasons.length);
  if (idx === lastReasonIdx) idx = (idx + 1) % loveReasons.length;
  lastReasonIdx = idx;
  box.classList.remove('hidden', 'reason-animating');
  void box.offsetWidth;
  box.textContent = '“' + loveReasons[idx] + '” ♥';
  box.classList.add('reason-animating');
}


// Author Popup Modal ("for last, click here")
const authorModal = document.getElementById('author-modal');
function openAuthorModal() {
  if (!authorModal) return;
  authorModal.classList.remove('hidden');
  authorModal.classList.add('flex');
  requestAnimationFrame(() => authorModal.classList.add('open'));
}
function closeAuthorModal() {
  if (!authorModal) return;
  authorModal.classList.remove('open');
  setTimeout(() => {
    authorModal.classList.add('hidden');
    authorModal.classList.remove('flex');
  }, 300);
}
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && authorModal && !authorModal.classList.contains('hidden')) {
    closeAuthorModal();
  }
});
