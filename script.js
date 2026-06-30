/* ==============================================
   مولوتوف — تعلم HTML للأطفال
   سكريبت V4: شرح تاج + اختياري + كتابي
   ============================================== */

'use strict';

const EXAMPLES = [
  { id: 1, code: `<!DOCTYPE html>
<html>
<head><title>صفحة كاملة</title></head>
<body>
  <h1>أهلاً! 👋</h1>
  <p>أنا بتعلم HTML مع مولوتوف 🤖</p>
</body>
</html>` },
  { id: 2, code: `<section style="background:#EDE9FE;padding:20px;border-radius:16px">
  <h1>📕 اسم موقعي</h1>
  <p>دي صفحة كاملة بكل الأساسيات.</p>
  <img src="https://placehold.co/80/8B5CF6/white?text=HTML" alt="HTML">
</section>` },
  { id: 3, code: `<h1>🏆 أكبر عنوان (h1)</h1>
<h2>📰 h2 — عنوان فرعي</h2>
<h3>📑 h3 — عنوان قسم</h3>
<h4>📄 h4</h4>
<h5>📃 h5</h5>
<h6>🔖 h6 — الأصغر</h6>` },
  { id: 4, code: `<h1>مولوتوف</h1>
<h2>إيه هي HTML؟</h2>
<h3>الوسوم (Tags)</h3>
<h2>إزاي تبدأ؟</h2>
<h3>أول صفحة</h3>` },
  { id: 5, code: `<p>دي فقرة أولى فيها نص طويل شوية عشان نشوف شكل الفقرة.</p>
<p>دي فقرة تانية — هتظهر تحت الأولى مع مسافة.</p>` },
  { id: 6, code: `<p>أنا مولوتوف 🤖<br>وهعلمك HTML<br>خطوة بخطوة 💪</p>` },
  { id: 7, code: `<a href="https://www.google.com" target="_blank">👉 افتح جوجل</a>
<br><br>
<a href="https://example.com">🌐 مثال</a>` },
  { id: 8, code: `<a href="https://google.com" target="_blank">🪟 جوجل في نافذة جديدة</a>` },
  { id: 9, code: `<img src="https://placehold.co/150/8B5CF6/white?text=HTML" alt="شعار HTML" width="150">` },
  { id: 10, code: `<img src="https://placehold.co/80/38BDF8/white?text=TL" alt="مصغر" width="80">
<img src="https://placehold.co/120/22C55E/white?text=HTML" alt="وسط" width="120">
<img src="https://placehold.co/160/FACC15/black?text=HTML" alt="كبير" width="160">` },
  { id: 11, code: `<h2>🛒 قائمة تسوق</h2>
<ul>
  <li>🍎 تفاح</li>
  <li>🍌 موز</li>
  <li>🍇 عنب</li>
</ul>` },
  { id: 12, code: `<h2>🥇 خطواتي</h2>
<ol>
  <li>أصحى 🛌</li>
  <li>أتعلم HTML 💻</li>
  <li>ألعب 🎮</li>
</ol>` },
  { id: 13, code: `<ul>
  <li>🍎 فواكه
    <ul><li>تفاح</li><li>موز</li></ul>
  </li>
  <li>🥦 خضروات
    <ul><li>جزر</li><li>خيار</li></ul>
  </li>
</ul>` },
  { id: 14, code: `<table border="1" style="border-collapse:collapse">
  <tr style="background:#8B5CF6;color:white">
    <th>المادة</th><th>الدرجة</th>
  </tr>
  <tr><td>HTML</td><td>⭐ 100%</td></tr>
  <tr><td>CSS</td><td>⭐ 95%</td></tr>
</table>` },
  { id: 15, code: `<table border="1" style="width:100%;text-align:center;border-collapse:collapse">
  <tr style="background:#7C3AED;color:white">
    <th>الاسم</th><th>الدرجة</th><th>التقييم</th>
  </tr>
  <tr><td>مولوتوف</td><td>100</td><td>🏆</td></tr>
  <tr><td>أنت</td><td>100</td><td>🌟</td></tr>
</table>` },
  { id: 16, code: `<p><b>هذا نص عريض (b)</b></p>
<p><strong>هذا نص قوي (strong)</strong></p>
<p><i>هذا نص مائل (i)</i></p>
<p><em>هذا نص تأكيد (em)</em></p>` }
];

let score = 0;
let totalQs = 0;

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

const D = {};

function cache() {
  D.toggle = $('#navToggle');
  D.links = $('#navLinks');
  D.navLinks = $$('.nav-link');
  D.bubble = $('#speechBubble');
  D.speech = $('#speechText');
  D.editor = $('#codeEditor');
  D.run = $('#runCode');
  D.clear = $('#clearCode');
  D.refresh = $('#refreshPreview');
  D.frame = $('#previewFrame');
  D.samples = $$('.btn-sample');
  D.codes = $$('.btn-code');
  D.stars = $('#starsContainer');
  D.count = $('#scoreCount');
  D.msg = $('#scoresMessage');
  D.progressFill = $('#progressFill');
  D.progressText = $('#progressText');
  D.cards = $$('.lesson-card');
  D.mqOpts = $$('.mq-opt');
  D.wqBtns = $$('.btn-wq-check');
}

const MSG = {
  hi: ['أهلاً! أنا مولوتوف 🤖', 'مرحباً! خلينا نبدأ 🚀', 'كل تاج شرح + اختياري + كتابي 😍'],
  ok: ['أحسنت! 👍', 'ممتاز! 🎉', 'صح! 💪', 'برافو! 🌟'],
  no: ['للأسف 😅', 'مش الصح 🤔', 'غلط 🧐', 'حاول تاني 💪'],
  done: ['ماشاء الله! 🎉', 'أنت بطل! 🏆', 'مبروك! 🥳']
};

function rand(a) { return a[Math.floor(Math.random() * a.length)]; }

function say(t) {
  if (D.bubble && D.speech) {
    D.speech.textContent = t;
    D.bubble.style.animation = 'none';
    void D.bubble.offsetHeight;
    D.bubble.style.animation = 'pop-in 0.5s cubic-bezier(.68,-.55,.27,1.55)';
  }
}

// === NAV ===
function initNav() {
  if (D.toggle) D.toggle.onclick = () => D.links.classList.toggle('open');
  D.navLinks.forEach(a => a.onclick = () => D.links.classList.remove('open'));
  window.onscroll = () => {
    const ids = ['hero','lessons','exam','playground','scores'];
    let cur = 'hero';
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 150) cur = id;
    });
    D.navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  };
}

// === PLAYGROUND ===
let tout;
function run() {
  const f = D.frame;
  const d = f.contentDocument || f.contentWindow.document;
  d.open(); d.write(D.editor.value); d.close();
}

function initPlay() {
  if (D.run) D.run.onclick = run;
  if (D.clear) D.clear.onclick = () => {
    D.editor.value = '<!DOCTYPE html>\n<html>\n<body>\n  <h1>أهلاً! 👋</h1>\n  <p>أنا بتعلم HTML مع مولوتوف 🤖</p>\n</body>\n</html>';
    run();
  };
  if (D.refresh) D.refresh.onclick = run;
  if (D.editor) D.editor.oninput = () => { clearTimeout(tout); tout = setTimeout(run, 800); };
  D.samples.forEach(b => b.onclick = () => {
    const i = parseInt(b.dataset.sample) - 1;
    if (EXAMPLES[i]) { D.editor.value = EXAMPLES[i].code; run(); say(`مثال ${i+1} جاهز 🚀`); }
  });
  D.codes.forEach(b => b.onclick = () => {
    const i = parseInt(b.dataset.code) - 1;
    if (EXAMPLES[i]) {
      D.editor.value = EXAMPLES[i].code;
      document.getElementById('playground').scrollIntoView({ behavior: 'smooth' });
      setTimeout(run, 400);
      say('الكود جاهز! اضغط تشغيل 🚀');
    }
  });
  setTimeout(run, 300);
}

// === QUIZZES ===
function countAllQs() {
  return $$('.mq-opt:not(.answered), .wq-input:not([data-answered])').length;
}

function calcTotalQs() {
  // Count all unique question elements
  const mqCount = $$('.mq-question').length || 0;
  const wqCount = $$('.wq-question').length || 0;
  return mqCount + wqCount;
}

let TOTAL = 0;

function initQs() {
  // Calculate total
  TOTAL = $$('.mq-question').length + $$('.wq-question').length;
  document.getElementById('scoreTotal').textContent = TOTAL;

  // MCQ
  D.mqOpts.forEach(opt => {
    opt.onclick = () => {
      if (opt.classList.contains('answered')) return;
      const q = opt.closest('.mq-question');
      const fb = q.querySelector('.mq-feedback');
      const ok = opt.dataset.correct === 'true';
      const all = q.querySelectorAll('.mq-opt');
      all.forEach(o => o.classList.add('answered'));
      if (ok) {
        opt.classList.add('correct');
        fb.textContent = '✅ صح! 🎉';
        fb.className = 'mq-feedback show correct';
        score++;
        say(rand(MSG.ok));
        miniConfetti();
      } else {
        opt.classList.add('wrong');
        all.forEach(o => { if (o.dataset.correct === 'true') o.classList.add('correct'); });
        fb.textContent = '❌ غلط! ' + rand(MSG.no);
        fb.className = 'mq-feedback show wrong';
        say(rand(MSG.no));
      }
      saveProgress();
      up();
    };
  });

  // Written Quiz
  D.wqBtns.forEach(btn => {
    btn.onclick = () => {
      const q = btn.closest('.wq-question');
      const input = q.querySelector('.wq-input');
      const fb = q.querySelector('.wq-feedback');
      const answer = q.dataset.answer.trim().toLowerCase();
      const userAns = input.value.trim().toLowerCase();

      if (!userAns || input.dataset.answered) return;
      input.dataset.answered = 'true';

      if (userAns === answer) {
        fb.textContent = '✅ صح! إجابة ممتازة! 🎉';
        fb.className = 'wq-feedback show correct';
        score++;
        say(rand(MSG.ok));
        miniConfetti();
      } else {
        fb.textContent = `❌ غلط! الإجابة الصحيحة: ${answer}`;
        fb.className = 'wq-feedback show wrong';
        say(rand(MSG.no));
      }
      btn.disabled = true;
      btn.style.opacity = '0.5';
      input.disabled = true;
      saveProgress();
      up();
    };
  });
}

// === SCORES ===
function up() {
  D.count.textContent = score;

  // Build stars dynamically
  D.stars.innerHTML = '';
  for (let i = 0; i < TOTAL; i++) {
    const s = document.createElement('span');
    s.className = i < score ? 'star filled' : 'star empty';
    s.textContent = i < score ? '★' : '☆';
    D.stars.appendChild(s);
  }

  const pct = TOTAL > 0 ? Math.min((score / TOTAL) * 100, 100) : 0;
  D.progressFill.style.width = `${pct}%`;

  // Completed lessons
  let done = 0;
  for (let i = 1; i <= 8; i++) {
    const c = document.querySelector(`.lesson-card[data-lesson="${i}"]`);
    if (c && c.classList.contains('completed')) done++;
  }
  D.progressText.textContent = `${done} / 8`;

  if (score === 0) D.msg.textContent = 'جاوب على الأسئلة عشان تجمع النجوم 🌟';
  else if (score < Math.floor(TOTAL/2)) D.msg.textContent = 'بداية قوية! استمر 👍';
  else if (score < TOTAL) D.msg.textContent = 'ماشاء الله! كمل 🤩';
  else { D.msg.textContent = '🎉 ألف مبروك! أنت بطل HTML! 🎉'; confetti(); }

  // Check lesson completion for MCQ questions
  document.querySelectorAll('.lesson-card').forEach(card => {
    const mqs = card.querySelectorAll('.mq-question');
    const wqs = card.querySelectorAll('.wq-question');
    let allMqDone = true;
    mqs.forEach(q => {
      if (q.querySelectorAll('.mq-opt.answered').length === 0) allMqDone = false;
    });
    let allWqDone = true;
    wqs.forEach(q => {
      if (!q.querySelector('.wq-input')?.dataset?.answered) allWqDone = false;
    });
    if (allMqDone && allWqDone) card.classList.add('completed');
  });

  // Progress text
  done = 0;
  for (let i = 1; i <= 8; i++) {
    const c = document.querySelector(`.lesson-card[data-lesson="${i}"]`);
    if (c && c.classList.contains('completed')) done++;
  }
  D.progressText.textContent = `${done} / 8`;

  // Check if cert should show
  checkCertificate();
}

// === CONFETTI ===
function confetti() {
  const c = document.createElement('div'); c.className = 'confetti-container'; document.body.appendChild(c);
  const cl = ['#8B5CF6','#38BDF8','#FACC15','#FB923C','#22C55E','#EF4444','#EC4899'];
  const sh = ['●','■','▲','★','♦','❤','✦'];
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('div'); p.className = 'confetti-piece';
    p.textContent = sh[Math.floor(Math.random()*sh.length)];
    p.style.left = `${Math.random()*100}%`;
    p.style.color = cl[Math.floor(Math.random()*cl.length)];
    p.style.fontSize = `${10+Math.random()*16}px`;
    p.style.animationDuration = `${2+Math.random()*2}s`;
    p.style.animationDelay = `${Math.random()*0.5}s`;
    c.appendChild(p);
  }
  setTimeout(() => c.remove(), 4000);
}

function miniConfetti() {
  const c = document.createElement('div'); c.className = 'confetti-container'; document.body.appendChild(c);
  for (let i = 0; i < 15; i++) {
    const p = document.createElement('div'); p.className = 'confetti-piece';
    p.textContent = '✨';
    p.style.left = `${30+Math.random()*40}%`;
    p.style.color = ['#8B5CF6','#FACC15','#22C55E','#38BDF8'][Math.floor(Math.random()*4)];
    p.style.fontSize = `${14+Math.random()*10}px`;
    p.style.animationDuration = `${1.5+Math.random()*1}s`;
    c.appendChild(p);
  }
  setTimeout(() => c.remove(), 3000);
}

// === EXAM (PRACTICAL TEST) ===
const EXAM_RULES = {
  1: {
    checks: [
      { pattern: /<!DOCTYPE html>/i, msg: '✅ &lt;!DOCTYPE html&gt; موجود' },
      { pattern: /<html[\s>]/i, msg: '✅ &lt;html&gt; موجود' },
      { pattern: /<head[\s>]/i, msg: '✅ &lt;head&gt; موجود' },
      { pattern: /<title[\s>]/i, msg: '✅ &lt;title&gt; موجود' },
      { pattern: /<body[\s>]/i, msg: '✅ &lt;body&gt; موجود' }
    ],
    hint: '<!DOCTYPE html>\n<html>\n<head>\n  <title>عنوان الصفحة</title>\n</head>\n<body>\n  <h1>مرحباً!</h1>\n</body>\n</html>'
  },
  2: {
    checks: [
      { pattern: /<h1[^>]*>[^<]+<\/h1>/i, msg: '✅ &lt;h1&gt; فيه نص' },
      { pattern: /<h2[^>]*>[^<]+<\/h2>/i, msg: '✅ &lt;h2&gt; فيه نص' },
      { pattern: /<h3[^>]*>[^<]+<\/h3>/i, msg: '✅ &lt;h3&gt; فيه نص' }
    ],
    hint: '<h1>أهلاً</h1>\n<h2>عن HTML</h2>\n<h3>أساسيات اللغة</h3>'
  },
  3: {
    checks: [
      { pattern: /<p[\s>]/i, msg: '✅ &lt;p&gt; موجود' },
      { pattern: /<br\s*\/?\s*>/i, msg: '✅ &lt;br&gt; موجود' }
    ],
    hint: '<p>هذا سطر أول<br>\nوهذا سطر ثاني<br>\nوهذا سطر ثالث</p>'
  },
  4: {
    checks: [
      { pattern: /<a\s+[^>]*href=/i, msg: '✅ &lt;a&gt; فيه href' },
      { pattern: /<img\s+[^>]*src=/i, msg: '✅ &lt;img&gt; فيه src' },
      { pattern: /<img\s+[^>]*alt=/i, msg: '✅ &lt;img&gt; فيه alt' }
    ],
    hint: '<a href="https://google.com">جوجل</a>\n<img src="https://placehold.co/150" alt="صورة">'
  },
  5: {
    checks: [
      { pattern: /<ol[\s>]/i, msg: '✅ &lt;ol&gt; موجود' },
      { pattern: /<li[^>]*>[^<]+<\/li>/ig, msg: null, min: 3 }
    ],
    hint: '<ol>\n  <li>الخطوة الأولى</li>\n  <li>الخطوة الثانية</li>\n  <li>الخطوة الثالثة</li>\n</ol>'
  },
  6: {
    checks: [
      { pattern: /<table[\s>]/i, msg: '✅ &lt;table&gt; موجود' },
      { pattern: /<th[^>]*>[^<]+<\/th>/i, msg: '✅ &lt;th&gt; موجود' },
      { pattern: /<td[^>]*>[^<]+<\/td>/i, msg: '✅ &lt;td&gt; موجود' },
      { pattern: /<tr[\s>]/ig, msg: null, min: 2 }
    ],
    hint: '<table border="1">\n  <tr>\n    <th>الاسم</th><th>الدرجة</th>\n  </tr>\n  <tr>\n    <td>محمد</td><td>100</td>\n  </tr>\n  <tr>\n    <td>سارة</td><td>95</td>\n  </tr>\n</table>'
  }
};

function checkExam(code, taskId) {
  const rules = EXAM_RULES[taskId];
  if (!rules) return { pass: false, details: ['❌ مافيش قواعد للمهمة دي'] };

  const details = [];
  let allPass = true;

  for (const check of rules.checks) {
    if (check.min) {
      // Count matches
      const matches = code.match(check.pattern);
      const count = matches ? matches.length : 0;
      if (count >= check.min) {
        details.push(`✅ ${check.pattern.source.replace(/<.*?>|\\/g, '…')} (${count}/${check.min})`);
      } else {
        details.push(`❌ محتاج ${check.min} على الأقل — لقيت ${count} بس`);
        allPass = false;
      }
    } else {
      if (check.pattern.test(code)) {
        details.push(check.msg);
      } else {
        details.push(`❌ ${check.pattern.source.replace(/<.*?>|\\/g, '…')} — مش موجود`);
        allPass = false;
      }
    }
  }

  return { pass: allPass, details };
}

let examPassedCount = 0;
let examDone = {}; // Track which tasks done

function initExam() {
  const examIds = [1, 2, 3, 4, 5, 6];

  // Check buttons
  $$('.btn-exam-check').forEach(btn => {
    btn.onclick = () => {
      const id = parseInt(btn.dataset.exam);
      const ta = document.getElementById(`examCode${id}`);
      const fb = document.getElementById(`examFeedback${id}`);
      const status = document.getElementById(`examStatus${id}`);
      const task = document.querySelector(`.exam-task[data-exam="${id}"]`);
      const code = ta.value.trim();

      if (!code) {
        fb.innerHTML = '❌ اكتب كود الأول!';
        fb.className = 'exam-feedback show fail';
        return;
      }

      const result = checkExam(code, id);
      let html = '';
      result.details.forEach(d => { html += `<div>${d}</div>`; });

      if (result.pass) {
        fb.innerHTML = `<strong>✅ ممتاز! المهمة ${id} تمت! 🎉</strong><br>` + html;
        fb.className = 'exam-feedback show pass';
        status.textContent = '✅';
        task.classList.add('passed');
        task.classList.remove('failed');

        if (!examDone[id]) {
          examDone[id] = true;
          examPassedCount++;
          saveProgress();
          miniConfetti();
          say(`أحسنت! مهمة ${id}/6 🎉`);
          updateExamProgress();
        }
      } else {
        fb.innerHTML = `<strong>❌ في حاجات ناقصة! حاول تاني 💪</strong><br>` + html;
        fb.className = 'exam-feedback show fail';
        status.textContent = '❌';
        task.classList.add('failed');
        task.classList.remove('passed');
        say(rand(MSG.no));
      }
    };
  });

  // Hint buttons
  $$('.btn-exam-hint').forEach(btn => {
    btn.onclick = () => {
      const id = parseInt(btn.dataset.exam);
      const rules = EXAM_RULES[id];
      if (rules && rules.hint) {
        const ta = document.getElementById(`examCode${id}`);
        ta.value = rules.hint;
        say(`هذا نموذج للمهمة ${id} 👀`);
      }
    };
  });
}

function updateExamProgress() {
  const pct = (examPassedCount / 6) * 100;
  document.getElementById('examProgressFill').style.width = `${pct}%`;
  document.getElementById('examProgressText').textContent = `${examPassedCount} / 6`;

  if (examPassedCount === 6) {
    say('🎉 ماشاء الله! خلصت كل المهام! أنت بطل HTML! 🏆');
    confetti();
    checkCertificate();
  }
}

// === SAVE / LOAD ===
const SAVE_KEY = 'molotov_save_v1';

function saveProgress() {
  const mqAll = $$('.mq-opt');
  const mqData = {};
  mqAll.forEach((opt, i) => {
    mqData[i] = {
      answered: opt.classList.contains('answered'),
      correct: opt.classList.contains('correct'),
      wrong: opt.classList.contains('wrong')
    };
  });

  const wqAll = $$('.wq-input');
  const wqData = {};
  wqAll.forEach((input, i) => {
    wqData[i] = {
      answered: input.dataset.answered === 'true',
      value: input.value
    };
  });

  const data = {
    score: score,
    examPassedCount: examPassedCount,
    examDone: Object.assign({}, examDone),
    mq: mqData,
    wq: wqData,
    userName: userName,
    total: TOTAL
  };

  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch (e) { /* quota exceeded, ignore */ }
}

function loadProgress() {
  let raw;
  try {
    raw = localStorage.getItem(SAVE_KEY);
  } catch (e) { return; }
  if (!raw) return;

  let data;
  try { data = JSON.parse(raw); } catch (e) { return; }
  if (!data || data.total !== TOTAL) return; // structure changed

  // Restore score
  if (typeof data.score === 'number') score = data.score;

  // Restore MCQ
  const mqAll = $$('.mq-opt');
  mqAll.forEach((opt, i) => {
    const saved = data.mq && data.mq[i];
    if (!saved || !saved.answered) return;
    opt.classList.add('answered');
    if (saved.correct) opt.classList.add('correct');
    if (saved.wrong) opt.classList.add('wrong');
  });

  // Restore feedback text for MCQ
  const mqQs = $$('.mq-question');
  mqQs.forEach((q, i) => {
    const opts = q.querySelectorAll('.mq-opt');
    const hasAnswered = Array.from(opts).some(o => o.classList.contains('answered'));
    if (!hasAnswered) return;
    const fb = q.querySelector('.mq-feedback');
    if (!fb) return;
    const hasCorrect = Array.from(opts).some(o => o.classList.contains('correct'));
    const hasWrong = Array.from(opts).some(o => o.classList.contains('wrong'));
    if (hasCorrect) {
      fb.textContent = '✅ صح! 🎉';
      fb.className = 'mq-feedback show correct';
    } else if (hasWrong) {
      fb.textContent = '❌ غلط! حاول تاني 💪';
      fb.className = 'mq-feedback show wrong';
    }
  });

  // Restore WQ
  const wqAll = $$('.wq-input');
  wqAll.forEach((input, i) => {
    const saved = data.wq && data.wq[i];
    if (!saved || !saved.answered) return;
    input.dataset.answered = 'true';
    input.value = saved.value || '';
    input.disabled = true;
    const btn = input.closest('.wq-question').querySelector('.btn-wq-check');
    if (btn) { btn.disabled = true; btn.style.opacity = '0.5'; }
    const wq = input.closest('.wq-question');
    const fb = wq.querySelector('.wq-feedback');
    const answer = wq.dataset.answer.trim().toLowerCase();
    const userAns = (saved.value || '').trim().toLowerCase();
    if (userAns === answer) {
      fb.textContent = '✅ صح! إجابة ممتازة! 🎉';
      fb.className = 'wq-feedback show correct';
    } else {
      fb.textContent = `❌ غلط! الإجابة الصحيحة: ${answer}`;
      fb.className = 'wq-feedback show wrong';
    }
  });

  // Restore exam progress
  if (data.examDone) {
    Object.keys(data.examDone).forEach(id => {
      if (data.examDone[id]) {
        examDone[id] = true;
        const task = document.querySelector(`.exam-task[data-exam="${id}"]`);
        const status = document.getElementById(`examStatus${id}`);
        if (task) {
          task.classList.add('passed');
          task.classList.remove('failed');
        }
        if (status) status.textContent = '✅';
      }
    });
  }
  if (typeof data.examPassedCount === 'number') examPassedCount = data.examPassedCount;

  // Restore userName
  if (data.userName) {
    userName = data.userName;
    const input = document.getElementById('userNameInput');
    if (input) input.value = userName;
  }
}

// === NAME INPUT ===
let userName = '';

function initName() {
  const input = document.getElementById('userNameInput');
  if (!input) return;

  // userName already restored by loadProgress() if saved
  if (userName) input.value = userName;

  input.oninput = () => {
    userName = input.value.trim();
    if (userName) saveProgress();
  };
}

// === CERTIFICATE ===
let certShown = false;

function checkCertificate() {
  if (certShown) return;
  // Need ALL stars AND all exam tasks passed
  if (score >= TOTAL && TOTAL > 0 && examPassedCount >= 6 && userName) {
    showCertificate();
  }
}

function showCertificate() {
  certShown = true;
  const overlay = document.getElementById('certOverlay');
  const nameEl = document.getElementById('certName');
  const starsEl = document.getElementById('certStars');
  const dateEl = document.getElementById('certDate');

  if (!overlay || !nameEl) return;

  nameEl.textContent = `✨ ${userName} ✨`;

  // Show all filled stars
  let starHtml = '';
  for (let i = 0; i < TOTAL; i++) {
    starHtml += '⭐';
  }
  starsEl.innerHTML = starHtml;

  // Today's date
  const now = new Date();
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  dateEl.textContent = now.toLocaleDateString('ar-EG', options);

  overlay.classList.add('show');
  document.body.style.overflow = 'hidden';
  confetti();
  say('🎉 ألف مبروك! أنت بطل HTML حقيقي! 🏆');

  // Close
  document.getElementById('certClose').onclick = certClose;
  document.getElementById('certPrint').onclick = certPrint;

  // Click outside to close
  overlay.onclick = (e) => { if (e.target === overlay) certClose(); };
}

function certClose() {
  document.getElementById('certOverlay').classList.remove('show');
  document.body.style.overflow = '';
}

function certPrint() {
  const overlay = document.getElementById('certOverlay');
  const actions = overlay.querySelector('.cert-actions');
  actions.style.display = 'none';
  window.print();
  actions.style.display = '';
}

// === GREETING ===
function initGreet() {
  setTimeout(() => say(rand(MSG.hi)), 800);
  setInterval(() => { if (!document.hidden) say(rand(MSG.hi)); }, 30000);
}

// === INIT ===
document.addEventListener('DOMContentLoaded', () => {
  cache();
  initNav();
  initPlay();
  initQs();
  initExam();
  loadProgress();
  initName();
  initGreet();
  up();
});
