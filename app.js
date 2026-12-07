(function () {
  const LISTENING = window.OLIMPIADA_LISTENING || [];
  const READING = window.OLIMPIADA_READING || [];
  const WRITING = window.OLIMPIADA_WRITING || { shortQuestions: [], essays: [] };
  const IDIOMS = window.OLIMPIADA_IDIOMS || [];
  const REAL2025 = window.OLIMPIADA_2025 || { pages: [], listening: [], writing: {}, reading: [] };

  const IDIOM_TYPES = {
    sokdam: { label: "속담 · Maqol", cls: "tag-orta" },
    gwanyong: { label: "관용어 · Ibora", cls: "tag-oson" },
    saja: { label: "사자성어 · 4 iyeroglif", cls: "tag-qiyin" }
  };

  const STORAGE_KEY = "koreys_olimpiada_iv_state_v1";

  const TIER_LABELS = {
    oson: { name: "Oson", cls: "tag-oson", pts: "0,9 ball" },
    orta: { name: "O‘rta", cls: "tag-orta", pts: "1,1 ball" },
    qiyin: { name: "Qiyin", cls: "tag-qiyin", pts: "1,3 ball" },
    ota_qiyin: { name: "O‘ta qiyin", cls: "tag-ota", pts: "1,7 ball" }
  };

  const state = {
    view: "home", // home | exam | original | practice | guide
    exam: {
      started: false,
      phase: 1, // 1: Listening+Writing (100m), 2: Reading (60m), 3: Finished
      activeTab: "listening", // listening | writing | reading
      secondsLeft: 100 * 60,
      breakSecondsLeft: 15 * 60,
      listeningAns: {},
      readingAns: {},
      writingShort: {}, // id -> [val0, val1]
      essayText: "",
      wongoji: false,
      selfScores: { content: 10, structure: 6, vocab: 8, style: 4 },
      lastScore: null
    },
    original: {
      readingAns: {},
      listeningAns: {},
      writingShort: {},
      checked: false
    },
    practice: {
      section: "listening", // listening | reading | writing
      tier: "all",
      category: "all",
      listeningAns: {},
      readingAns: {},
      writingShort: {},
      essaysText: {},
      essaySelfScores: {},
      revealed: {}
    },
    idioms: {
      submode: "dict", // dict | flashcard | quiz
      filter: "all", // all | sokdam | gwanyong | saja | topik56 | starred | unlearned
      search: "",
      starred: {},
      learned: {},
      fcIndex: 0,
      fcFlipped: false,
      fcShuffledIds: null,
      quizQuestions: [],
      quizAnswers: {}
    },
    real2025: {
      tab: "reading", // reading | writing | listening | scans
      readingAns: {},
      listeningAns: {},
      writingShort: {},
      essayText: "",
      selfScores: { content: 10, structure: 6, vocab: 8, style: 4 },
      checkedReading: false,
      checkedWriting: false,
      scanPage: 1
    },
    audio: {
      speakingKey: null,
      rate: 1.0,
      statusText: ""
    }
  };

  let examInterval = null;
  let breakInterval = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.exam) {
        Object.assign(state.exam, saved.exam);
        if (state.exam.started && state.exam.phase < 3) {
          startPhaseTimer();
        }
      }
      if (saved.original) Object.assign(state.original, saved.original);
      if (saved.practice) Object.assign(state.practice, saved.practice);
      if (saved.idioms) {
        state.idioms.starred = saved.idioms.starred || {};
        state.idioms.learned = saved.idioms.learned || {};
      }
      if (saved.real2025) Object.assign(state.real2025, saved.real2025);
    } catch (e) {
      // ignore storage errors
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          exam: state.exam,
          original: state.original,
          practice: state.practice,
          idioms: {
            starred: state.idioms.starred,
            learned: state.idioms.learned
          },
          real2025: state.real2025
        })
      );
    } catch (e) {
      // ignore
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatPassage(text) {
    if (!text) return "";
    // Preserve deliberate <u>...</u> tags used for underlined exam prompts
    const placeholderOpen = "___U_OPEN___";
    const placeholderClose = "___U_CLOSE___";
    const safe = text
      .replace(/<u>/g, placeholderOpen)
      .replace(/<\/u>/g, placeholderClose);
    return escapeHtml(safe)
      .replace(new RegExp(placeholderOpen, "g"), "<u>")
      .replace(new RegExp(placeholderClose, "g"), "</u>")
      .replace(/\n/g, "<br>");
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function normalizeKorean(s) {
    return String(s || "")
      .trim()
      .replace(/[.?!,\s]+$/g, "")
      .replace(/\s+/g, " ");
  }

  function isShortBlankCorrect(blankObj, userVal) {
    const normUser = normalizeKorean(userVal);
    if (!normUser) return false;
    return blankObj.accepted.some(
      (acc) => normalizeKorean(acc) === normUser || normalizeKorean(acc).replace(/\s/g, "") === normUser.replace(/\s/g, "")
    );
  }

  // ==================== AUDIO (Web Speech API) ====================
  function stopAudio() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    state.audio.speakingKey = null;
    state.audio.statusText = "";
    updateAudioBars();
  }

  function getKoreanVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("ko")) || null
    );
  }

  function playDialogue(audioKey, scriptLines) {
    if (!("speechSynthesis" in window)) {
      alert("Brauzeringiz ovozli o‘qishni (Web Speech API) qo‘llab-quvvatlamaydi. 'Matnni ko‘rsatish' tugmasidan foydalanishingiz mumkin.");
      return;
    }
    if (state.audio.speakingKey === audioKey) {
      stopAudio();
      return;
    }
    stopAudio();

    const voice = getKoreanVoice();
    state.audio.speakingKey = audioKey;
    let idx = 0;

    function speakNext() {
      if (state.audio.speakingKey !== audioKey) return;
      if (idx >= scriptLines.length) {
        state.audio.speakingKey = null;
        state.audio.statusText = "Ijro yakunlandi";
        updateAudioBars();
        return;
      }
      const line = scriptLines[idx];
      const utter = new SpeechSynthesisUtterance(line.text);
      utter.lang = "ko-KR";
      if (voice) utter.voice = voice;
      utter.rate = state.audio.rate;
      if (line.speaker.includes("남자")) utter.pitch = 0.88;
      else if (line.speaker.includes("여자")) utter.pitch = 1.14;
      else utter.pitch = 1.0;

      state.audio.statusText = `Ijro etilmoqda (${idx + 1}/${scriptLines.length}): ${line.speaker}`;
      updateAudioBars();

      utter.onend = () => {
        idx += 1;
        setTimeout(speakNext, 260);
      };
      utter.onerror = () => {
        state.audio.speakingKey = null;
        state.audio.statusText = "Koreyscha TTS ovozi topilmadi — skriptni ochib o‘qishingiz mumkin";
        updateAudioBars();
      };
      window.speechSynthesis.speak(utter);
    }

    speakNext();
  }

  function updateAudioBars() {
    document.querySelectorAll("[data-audio-key]").forEach((bar) => {
      const key = bar.getAttribute("data-audio-key");
      const btn = bar.querySelector(".audio-play-btn");
      const status = bar.querySelector(".audio-status");
      if (!btn || !status) return;
      if (state.audio.speakingKey === key) {
        btn.textContent = "■ To‘xtatish";
        status.textContent = state.audio.statusText || "Ijro etilmoqda...";
      } else {
        btn.textContent = "▶ Audioni eshitish";
        status.textContent = `Tezlik: ${state.audio.rate.toFixed(2).replace(/\.00$/, ".0")}x`;
      }
    });
  }

  // ==================== TIMERS ====================
  function updateTimerUI() {
    const pill = document.getElementById("global-timer-pill");
    const phaseLabel = document.getElementById("timer-phase-label");
    const display = document.getElementById("timer-display");
    if (!pill || !phaseLabel || !display) return;

    if (state.view === "exam" && state.exam.started && state.exam.phase < 3) {
      pill.classList.remove("hidden");
      phaseLabel.textContent =
        state.exam.phase === 1 ? "1-bosqich" : "2-bosqich";
      display.textContent = formatTime(state.exam.secondsLeft);
      pill.classList.toggle("warning", state.exam.secondsLeft <= 300);
    } else {
      pill.classList.add("hidden");
    }
  }

  function startPhaseTimer() {
    clearInterval(examInterval);
    updateTimerUI();
    examInterval = setInterval(() => {
      if (!state.exam.started || state.exam.phase >= 3) {
        clearInterval(examInterval);
        return;
      }
      state.exam.secondsLeft -= 1;
      if (state.exam.secondsLeft <= 0) {
        state.exam.secondsLeft = 0;
        clearInterval(examInterval);
        if (state.exam.phase === 1) {
          openBreakModal();
        } else if (state.exam.phase === 2) {
          finishExam();
        }
      }
      updateTimerUI();
      if (state.exam.secondsLeft % 15 === 0) saveState();
    }, 1000);
  }

  function openBreakModal() {
    clearInterval(examInterval);
    state.exam.breakSecondsLeft = 15 * 60;
    const modal = document.getElementById("break-modal");
    const disp = document.getElementById("break-timer-display");
    modal.classList.remove("hidden");
    disp.textContent = formatTime(state.exam.breakSecondsLeft);

    clearInterval(breakInterval);
    breakInterval = setInterval(() => {
      state.exam.breakSecondsLeft -= 1;
      disp.textContent = formatTime(state.exam.breakSecondsLeft);
      if (state.exam.breakSecondsLeft <= 0) {
        startPhase2();
      }
    }, 1000);
  }

  function startPhase2() {
    clearInterval(breakInterval);
    document.getElementById("break-modal").classList.add("hidden");
    state.exam.phase = 2;
    state.exam.activeTab = "reading";
    state.exam.secondsLeft = 60 * 60;
    saveState();
    startPhaseTimer();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== SCORING ====================
  function computeExamScore() {
    let listeningScore = 0;
    let listeningCorrect = 0;
    const tierStats = {
      oson: { got: 0, max: 0, correct: 0, total: 0 },
      orta: { got: 0, max: 0, correct: 0, total: 0 },
      qiyin: { got: 0, max: 0, correct: 0, total: 0 },
      ota_qiyin: { got: 0, max: 0, correct: 0, total: 0 }
    };
    const catStats = {};

    LISTENING.forEach((q) => {
      tierStats[q.tier].max += q.points;
      tierStats[q.tier].total += 1;
      if (!catStats[q.category]) catStats[q.category] = { correct: 0, total: 0 };
      catStats[q.category].total += 1;
      if (state.exam.listeningAns[q.id] === q.answer) {
        listeningScore += q.points;
        listeningCorrect += 1;
        tierStats[q.tier].got += q.points;
        tierStats[q.tier].correct += 1;
        catStats[q.category].correct += 1;
      }
    });

    let readingScore = 0;
    let readingCorrect = 0;
    READING.forEach((q) => {
      tierStats[q.tier].max += q.points;
      tierStats[q.tier].total += 1;
      if (!catStats[q.category]) catStats[q.category] = { correct: 0, total: 0 };
      catStats[q.category].total += 1;
      if (state.exam.readingAns[q.id] === q.answer) {
        readingScore += q.points;
        readingCorrect += 1;
        tierStats[q.tier].got += q.points;
        tierStats[q.tier].correct += 1;
        catStats[q.category].correct += 1;
      }
    });

    // Writing short questions (2 tasks * 2 blanks = 4 blanks, 15 ball total -> 3.75 per blank)
    const examShorts = WRITING.shortQuestions.filter((w) => w.inExam);
    let shortScore = 0;
    let shortCorrectBlanks = 0;
    let shortTotalBlanks = 0;
    examShorts.forEach((w) => {
      const vals = state.exam.writingShort[w.id] || [];
      const perBlank = w.points / w.blanks.length;
      w.blanks.forEach((b, idx) => {
        shortTotalBlanks += 1;
        if (isShortBlankCorrect(b, vals[idx])) {
          shortScore += perBlank;
          shortCorrectBlanks += 1;
        }
      });
    });

    const s = state.exam.selfScores;
    const essayScore =
      state.exam.essayText.trim().length > 0
        ? Number(s.content) + Number(s.structure) + Number(s.vocab) + Number(s.style)
        : 0;

    const writingScore = shortScore + essayScore;
    const total = listeningScore + writingScore + readingScore;

    return {
      listeningScore: Number(listeningScore.toFixed(1)),
      listeningCorrect,
      readingScore: Number(readingScore.toFixed(1)),
      readingCorrect,
      shortScore: Number(shortScore.toFixed(2)),
      shortCorrectBlanks,
      shortTotalBlanks,
      essayScore: Number(essayScore.toFixed(1)),
      writingScore: Number(writingScore.toFixed(1)),
      total: Number(total.toFixed(1)),
      tierStats,
      catStats
    };
  }

  function finishExam() {
    clearInterval(examInterval);
    clearInterval(breakInterval);
    stopAudio();
    state.exam.phase = 3;
    const res = computeExamScore();
    state.exam.lastScore = res;
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetExam() {
    clearInterval(examInterval);
    clearInterval(breakInterval);
    stopAudio();
    state.exam = {
      started: true,
      phase: 1,
      activeTab: "listening",
      secondsLeft: 100 * 60,
      breakSecondsLeft: 15 * 60,
      listeningAns: {},
      readingAns: {},
      writingShort: {},
      essayText: "",
      wongoji: state.exam.wongoji,
      selfScores: { content: 10, structure: 6, vocab: 8, style: 4 },
      lastScore: state.exam.lastScore
    };
    saveState();
    startPhaseTimer();
    render();
  }

  // ==================== SHARED QUESTION RENDERER ====================
  function renderAudioBar(audioKey, scriptLines) {
    const isPlaying = state.audio.speakingKey === audioKey;
    return `
      <div class="audio-bar no-print" data-audio-key="${audioKey}">
        <div class="audio-controls">
          <button type="button" class="btn-primary btn-sm audio-play-btn" data-action="play-audio" data-key="${audioKey}">
            ${isPlaying ? "■ To‘xtatish" : "▶ Audioni eshitish"}
          </button>
          <select class="select-input btn-sm" data-action="audio-rate" aria-label="Audio tezligi">
            <option value="0.85" ${state.audio.rate === 0.85 ? "selected" : ""}>0.85x (Sekin)</option>
            <option value="1" ${state.audio.rate === 1 ? "selected" : ""}>1.0x (Standart)</option>
            <option value="1.15" ${state.audio.rate === 1.15 ? "selected" : ""}>1.15x (Tez)</option>
          </select>
        </div>
        <span class="audio-status">${isPlaying ? escapeHtml(state.audio.statusText) : `Tezlik: ${state.audio.rate.toFixed(1)}x`}</span>
      </div>`;
  }

  function renderQuestionCard(q, opts) {
    const {
      section, // 'listening' | 'reading'
      displayNum,
      selectedIndex,
      showResult,
      allowRevealButton,
      isRevealed,
      modeKey
    } = opts;

    const tierInfo = TIER_LABELS[q.tier];
    const isVisual = typeof q.options[0] === "object" && q.options[0].svg;
    const circles = ["①", "②", "③", "④"];

    const optionsHtml = `
      <div class="${isVisual ? "options-grid-visual" : "options-list"}">
        ${q.options
          .map((opt, idx) => {
            const isSel = selectedIndex === idx;
            const isCorr = q.answer === idx;
            let cls = "option-btn";
            if (showResult || isRevealed) {
              if (isCorr) cls += " correct";
              else if (isSel && !isCorr) cls += " wrong";
            } else if (isSel) {
              cls += " selected";
            }
            const body = isVisual
              ? `<div class="svg-option-wrap">${opt.svg}<div class="svg-caption">${escapeHtml(opt.caption)}</div></div>`
              : `<span class="ko">${escapeHtml(opt)}</span>`;

            return `
              <button
                type="button"
                class="${cls}"
                data-action="pick-option"
                data-mode="${modeKey}"
                data-section="${section}"
                data-qid="${q.id}"
                data-idx="${idx}"
              >
                <span class="option-num">${idx + 1}</span>
                ${body}
              </button>`;
          })
          .join("")}
      </div>`;

    const audioKey = `${modeKey}-${section}-${q.id}`;
    const showScriptNow = showResult || isRevealed || (modeKey === "practice" && state.practice.revealed[audioKey + "-script"]);

    return `
      <article class="card question-card" id="qcard-${modeKey}-${section}-${q.id}">
        <div class="q-header">
          <div class="q-num">
            <span>${displayNum}-savol</span>
            <span class="tag ${tierInfo.cls}">${tierInfo.name} · ${tierInfo.pts}</span>
            <span class="tag tag-cat">${escapeHtml(q.category)}</span>
            ${q.isOriginal ? `<span class="tag tag-src">Asl sinov #${q.originalNum}</span>` : ""}
          </div>
          ${selectedIndex !== undefined ? `<span style="font-size:12px;font-weight:700;color:var(--cobalt-600);">Tanlandi: ${circles[selectedIndex]}</span>` : ""}
        </div>

        <div class="q-prompt ko">${escapeHtml(q.prompt).replace(/\n/g, "<br>")}</div>

        ${section === "listening" && q.script ? renderAudioBar(audioKey, q.script) : ""}

        ${q.image ? `<div class="question-fig-wrap"><img src="${escapeHtml(q.image)}" alt="${displayNum}-savol rasmi" loading="lazy" /></div>` : ""}

        ${q.passage ? `<div class="passage-box ko">${formatPassage(q.passage)}</div>` : ""}

        ${optionsHtml}

        <div class="q-footer-tools no-print">
          ${section === "listening" && q.script && !showResult ? `
            <button type="button" class="btn-light" data-action="toggle-script" data-target="script-${audioKey}">
              Skriptni ko‘rish / yashirish
            </button>` : ""}
          ${allowRevealButton && q.answer !== undefined ? `
            <button type="button" class="btn-light" data-action="reveal-answer" data-key="${modeKey}-${section}-${q.id}">
              ${isRevealed ? "Tahlilni yashirish" : "Javob va tahlilni ko‘rish"}
            </button>` : ""}
        </div>

        ${section === "listening" && q.script ? `
          <div class="script-box ko ${showScriptNow ? "" : "hidden"}" id="script-${audioKey}">
            <strong>Dialog / Matn skripti:</strong><br>
            ${q.script.map((l) => `<div><strong>${escapeHtml(l.speaker)}:</strong> ${escapeHtml(l.text)}</div>`).join("")}
          </div>` : ""}

        ${(showResult || isRevealed) && q.answer !== undefined ? `
          <div class="explanation-box">
            <strong>To‘g‘ri javob: ${circles[q.answer]}</strong> — ${escapeHtml(q.explanation)}
          </div>` : ""}
      </article>`;
  }

  function renderShortWritingCard(w, valuesObj, showCheck, prefix) {
    const vals = valuesObj[w.id] || ["", ""];
    return `
      <article class="card question-card">
        <div class="q-header">
          <div class="q-num">
            <span>${escapeHtml(w.title)}</span>
            <span class="tag tag-orta">${w.points} ball</span>
            ${w.isOriginal ? `<span class="tag tag-src">Asl sinov #${w.originalNum}</span>` : ""}
          </div>
        </div>
        <div class="q-prompt">${escapeHtml(w.prompt)}</div>
        <div class="passage-box ko">${formatPassage(w.passage)}</div>

        <div class="blank-inputs">
          ${w.blanks
            .map(
              (b, idx) => `
            <div class="blank-row">
              <label for="${prefix}-${w.id}-${idx}">${b.label}</label>
              <input
                id="${prefix}-${w.id}-${idx}"
                type="text"
                class="text-input"
                placeholder="Koreys tilida yozing (masalan: ${escapeHtml(b.model)})"
                value="${escapeHtml(vals[idx] || "")}"
                data-action="short-input"
                data-prefix="${prefix}"
                data-wid="${w.id}"
                data-bidx="${idx}"
              />
              ${showCheck ? `<span class="tag ${isShortBlankCorrect(b, vals[idx]) ? "tag-oson" : "tag-ota"}">${isShortBlankCorrect(b, vals[idx]) ? "To‘g‘ri" : `Namuna: ${escapeHtml(b.model)}`}</span>` : ""}
            </div>`
            )
            .join("")}
        </div>

        ${showCheck ? `
          <div class="explanation-box">
            <strong>Namuna javoblar va izoh:</strong><br>
            ${w.blanks.map((b) => `<div><strong>${b.label}:</strong> ${escapeHtml(b.accepted.slice(0, 3).join(" / "))} — <em>${escapeHtml(b.hint)}</em></div>`).join("")}
            <div style="margin-top:6px;">${escapeHtml(w.explanation)}</div>
          </div>` : ""}
      </article>`;
  }

  function renderEssayEditor(essay, textVal, selfScores, wongoji, prefix, showModel) {
    const withSpaces = textVal.length;
    const noSpaces = textVal.replace(/\s/g, "").length;
    const pct = Math.min(100, Math.round((withSpaces / 700) * 100));
    const fillColor = withSpaces >= 600 && withSpaces <= 720 ? "var(--emerald-600)" : withSpaces > 720 ? "var(--amber-500)" : "var(--cobalt-600)";
    const totalSelf = Number(selfScores.content) + Number(selfScores.structure) + Number(selfScores.vocab) + Number(selfScores.style);

    return `
      <article class="card question-card">
        <div class="q-header">
          <div class="q-num">
            <span>${escapeHtml(essay.title)}</span>
            <span class="tag tag-ota">${essay.points} ball · ${essay.targetChars}</span>
          </div>
          <button type="button" class="btn-light no-print" data-action="toggle-wongoji" data-prefix="${prefix}">
            ${wongoji ? "Oddiy muharrir" : "Wongoji chiziqlari"}
          </button>
        </div>

        <div class="passage-box">
          <div class="ko" style="font-weight:600;margin-bottom:8px;">${escapeHtml(essay.promptKor)}</div>
          <div style="font-size:13.5px;color:var(--slate-700);margin-bottom:8px;">${escapeHtml(essay.promptUzb)}</div>
          <ul class="rubric-list ko">
            ${essay.subQuestions.map((sq) => `<li>${escapeHtml(sq)}</li>`).join("")}
          </ul>
        </div>

        <div style="margin-bottom:10px;display:flex;gap:6px;flex-wrap:wrap;">
          ${essay.connectors.map((c) => `<span class="tag tag-cat ko">${escapeHtml(c)}</span>`).join("")}
        </div>

        <textarea
          class="essay-textarea ${wongoji ? "wongoji-mode" : ""}"
          placeholder="여기에 600~700자 분량의 한국어 에세이를 작성하십시오... (-다/는다 yozma uslubida)"
          data-action="essay-input"
          data-prefix="${prefix}"
          data-eid="${essay.id}"
        >${escapeHtml(textVal)}</textarea>

        <div class="char-meter">
          <span>Bo‘sh joylar bilan (공백 포함): <strong id="cnt-spaces-${prefix}-${essay.id}">${withSpaces}자</strong> (maqsad: 600~700자)</span>
          <span>Bo‘sh joysiz (공백 제외): <strong id="cnt-nospaces-${prefix}-${essay.id}">${noSpaces}자</strong></span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" id="cnt-bar-${prefix}-${essay.id}" style="width:${pct}%;background:${fillColor};"></div>
        </div>

        <div class="writing-box" style="margin-top:14px;">
          <div class="writing-box-head">
            <span>O‘z-o‘zini baholash (35 ballik insho mezoni)</span>
            <span id="self-total-${prefix}-${essay.id}">${totalSelf} / 35 ball</span>
          </div>
          <div class="rubric-self-grid">
            <div class="self-score-item">
              <label><span>Mazmun va 3 savolga javob</span><span>${selfScores.content} / 12</span></label>
              <input type="range" min="0" max="12" value="${selfScores.content}" data-action="self-score" data-prefix="${prefix}" data-eid="${essay.id}" data-field="content" />
            </div>
            <div class="self-score-item">
              <label><span>Tuzilma (Kirish-Asosiy-Xulosa)</span><span>${selfScores.structure} / 8</span></label>
              <input type="range" min="0" max="8" value="${selfScores.structure}" data-action="self-score" data-prefix="${prefix}" data-eid="${essay.id}" data-field="structure" />
            </div>
            <div class="self-score-item">
              <label><span>TOPIK 5–6 lug‘at va grammatika</span><span>${selfScores.vocab} / 10</span></label>
              <input type="range" min="0" max="10" value="${selfScores.vocab}" data-action="self-score" data-prefix="${prefix}" data-eid="${essay.id}" data-field="vocab" />
            </div>
            <div class="self-score-item">
              <label><span>Imlo va -다/는다 uslubi</span><span>${selfScores.style} / 5</span></label>
              <input type="range" min="0" max="5" value="${selfScores.style}" data-action="self-score" data-prefix="${prefix}" data-eid="${essay.id}" data-field="style" />
            </div>
          </div>
        </div>

        <div class="q-footer-tools no-print">
          <button type="button" class="btn-light" data-action="toggle-script" data-target="model-${prefix}-${essay.id}">
            TOPIK 6 namuna inshoni ko‘rish / yashirish
          </button>
        </div>

        <div class="script-box ${showModel ? "" : "hidden"}" id="model-${prefix}-${essay.id}">
          <strong>Namuna insho (TOPIK 6-daraja, ${essay.modelEssay.length}자):</strong>
          <div class="ko" style="margin-top:8px;white-space:pre-line;line-height:1.9;">${escapeHtml(essay.modelEssay)}</div>
          <div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--slate-200);">
            <strong>Tuzilish tahlili:</strong>
            <ul class="rubric-list" style="margin-top:4px;">
              ${essay.structureNotes.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}
            </ul>
          </div>
        </div>
      </article>`;
  }

  // ==================== VIEWS ====================
  function renderHome() {
    const last = state.exam.lastScore;
    return `
      <section class="rubric-banner">
        <div class="rubric-top">
          <div>
            <div style="font-size:13px;color:#93c5fd;font-weight:600;">IV Respublika koreys tili olimpiadasi · Rasmiy mezon asosida</div>
            <h2>RESPUBLIKA BOSQICHI</h2>
          </div>
          <div class="rubric-stats">
            <div class="stat-box">
              <div class="stat-val">150 ball</div>
              <div class="stat-sub">Eng yuqori ball</div>
            </div>
            <div class="stat-box">
              <div class="stat-val">160 daqiqa</div>
              <div class="stat-sub">Tanaffusdan tashqari</div>
            </div>
          </div>
        </div>
      </section>

      <div class="rubric-grid">
        <div class="card rubric-card">
          <h3>TINGLAB TUSHUNISH</h3>
          <div class="rubric-meta"><span>50 ball</span><span>40 ta savol</span></div>
          <ul class="rubric-list">
            <li>Savolga to‘g‘ri javob berish</li>
            <li>Gapning davomini topish</li>
            <li>Suhbatga sarlavha topish</li>
            <li>Suhbatga mos rasmni topish</li>
            <li>Suhbatdagi asosiy fikrni topish</li>
            <li>Suhbat joyini aniqlash</li>
          </ul>
        </div>

        <div class="card rubric-card">
          <h3>YOZMA ISH</h3>
          <div class="rubric-meta"><span>50 ball</span></div>
          <div class="writing-split">
            <div class="writing-box">
              <div class="writing-box-head"><span>Qisqa savol</span><span>15 ball</span></div>
              <p>Bo‘sh qoldirilgan joyni to‘ldirish (-ㅂ니다/습니다 va -ㄴ다/는다)</p>
            </div>
            <div class="writing-box">
              <div class="writing-box-head"><span>Insho</span><span>35 ball</span></div>
              <p>Berilgan mavzu bo‘yicha yozish (TOPIK 5–6 · 600~700자)</p>
            </div>
          </div>
        </div>

        <div class="card rubric-card">
          <h3>O‘QISH VA GRAMMATIKA</h3>
          <div class="rubric-meta"><span>50 ball</span><span>40 ta savol</span></div>
          <ul class="rubric-list">
            <li>So‘z va ibora ma’nosini topish</li>
            <li>So‘zlarni o‘z o‘rniga qo‘yish</li>
            <li>Bo‘sh joyga mos so‘zni topish</li>
            <li>Matnga sarlavha topish</li>
            <li>Ma’nodosh so‘zni topish</li>
          </ul>
        </div>
      </div>

      <div class="card" style="margin-bottom:18px;">
        <div class="tier-strip">
          <div>
            <strong style="font-size:15px;color:var(--heading);">Test savollari bahosi</strong>
            <div style="font-size:12.5px;color:var(--slate-500);">Har bir test yo‘nalishi uchun (40 savol = 50 ball)</div>
          </div>
          <div class="tier-pill"><span>Oson (1–10)</span><strong>10 ta × 0,9 ball</strong></div>
          <div class="tier-pill"><span>O‘rta (11–20)</span><strong>10 ta × 1,1 ball</strong></div>
          <div class="tier-pill"><span>Qiyin (21–30)</span><strong>10 ta × 1,3 ball</strong></div>
          <div class="tier-pill"><span>O‘ta qiyin (31–40)</span><strong>10 ta × 1,7 ball</strong></div>
        </div>

        <strong style="font-size:13.5px;color:var(--heading);letter-spacing:0.04em;">VAQT TAQSIMOTI</strong>
        <div class="timeline-bar">
          <div class="timeline-seg seg-1">
            <strong>Dastlabki 100 daqiqa</strong>
            <span>Tinglab tushunish va yozma ish uchun jami</span>
          </div>
          <div class="timeline-seg seg-2">
            <strong>15 daqiqa</strong>
            <span>Tanaffus</span>
          </div>
          <div class="timeline-seg seg-3">
            <strong>Keyingi 60 daqiqa</strong>
            <span>O‘qish va grammatika</span>
          </div>
        </div>

        <div class="rules-note">
          <strong>Muhim qoida:</strong> Javoblarni javob varaqasiga ko‘chirish uchun alohida vaqt berilmaydi.
          Eng yuqori ball olgan <strong>10 nafar ishtirokchi</strong> saralanadi. G‘oliblik uchun ballar teng bo‘lsa,
          <strong>yozma ish natijasi</strong> ustunlik beradi.
        </div>
      </div>

      ${last ? `
        <div class="card" style="margin-bottom:18px;border-left:5px solid var(--emerald-600);">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
            <div>
              <strong>Oxirgi topshirilgan To‘liq Imtihon natijasi:</strong>
              <span style="font-size:18px;font-weight:800;color:var(--emerald-600);margin-left:8px;">${last.total} / 150 ball</span>
              <div style="font-size:13px;color:var(--slate-500);margin-top:2px;">
                Tinglash: ${last.listeningScore}/50 · Yozma ish: ${last.writingScore}/50 · O‘qish: ${last.readingScore}/50
              </div>
            </div>
            <button class="btn-light" data-nav="exam">Natijani ko‘rish</button>
          </div>
        </div>` : ""}

      <div class="action-cards">
        <div class="card action-card">
          <div>
            <h3>1. To‘liq Imtihon Simulyatori (150 ball)</h3>
            <p>
              40 ta Tinglab tushunish (audio + SVG rasmlar), Yozma ish (Qisqa savol 15 ball + Insho 35 ball) va 40 ta O‘qish/Grammatika savoli.
              Rasmiy 100 + 15 + 60 daqiqa taymeri va 0,9 / 1,1 / 1,3 / 1,7 baholash tizimi bilan.
            </p>
          </div>
          <button class="btn-primary" data-action="go-exam-start">Imtihonni boshlash</button>
        </div>

        <div class="card action-card">
          <div>
            <h3>2. Yuborilgan Sinov To‘plami (Asl 26 savol)</h3>
            <p>
              Siz yuborgan 16 ta yozma/grammatika/o‘qish savoli va 10 ta tinglab tushunish (듣기) savoli bitta alohida bo‘limda —
              to‘liq tahlillar va audio ijrosi bilan.
            </p>
          </div>
          <button class="btn-secondary" data-nav="original">Asl sinovni yechish</button>
        </div>

        <div class="card action-card">
          <div>
            <h3>3. Yo‘nalishlar va TOPIK 5–6 Mashqi</h3>
            <p>
              Faqat xohlagan bo‘limingizni tanlang: Rasmli savollar, Sarlavha topish, So‘zlarni joylashtirish, Ma’nodosh so‘zlar,
              Insho mashqlari yoki O‘ta qiyin (1,7 ball) TOPIK 5–6 savollari.
            </p>
          </div>
          <button class="btn-success" data-nav="practice">Mashq rejimiga o‘tish</button>
        </div>

        <div class="card action-card">
          <div>
            <h3>4. Maqollar, Iboralar va 사자성어 (90 ta)</h3>
            <p>
              Olimpiada va TOPIK 4–6 da eng ko‘p tushadigan 30 ta 속담 (maqol), 35 ta 관용어 (ibora) va 25 ta 사자성어 —
              o‘zbekcha ma’nosi, misol gaplar, Flashcard kartochkalari va 10 savollik Blits-test bilan.
            </p>
          </div>
          <button class="btn-warning" data-nav="idioms">Maqol va iboralarni ochish</button>
        </div>

        <div class="card action-card" style="grid-column: 1 / -1;">
          <div>
            <h3>5. 2025-yilgi Asl III Respublika Olimpiadasi (To‘liq 20 sahifa)</h3>
            <p>
              2025-yilgi haqiqiy Respublika bosqichi imtihoni: <strong>O‘qish (1–40, 50 ball)</strong> avtomatik tekshiruv va tahlillari bilan,
              <strong>Yozma ish (15 + 35 ball)</strong> namuna insho bilan, <strong>Tinglash (1–40)</strong> varaqasi hamda barcha 20 ta asl skan sahifa.
            </p>
          </div>
          <button class="btn-secondary" data-nav="real2025">2025 Asl Olimpiadasini ochish</button>
        </div>
      </div>
    `;
  }

  function renderExam() {
    if (!state.exam.started) {
      return `
        <div class="card" style="max-width:740px;margin:20px auto;text-align:center;padding:32px;">
          <div class="modal-badge">TO‘LIQ IMTIHON REJIMI · 150 BALL</div>
          <h2 style="margin:6px 0 10px;">IV Respublika bosqichi sinov imtihoni</h2>
          <p style="color:var(--slate-700);font-size:14.5px;">
            Imtihon rasmiy jadval bo‘yicha ikki bosqichdan iborat:<br>
            <strong>1-bosqich (100 daqiqa):</strong> Tinglab tushunish (40 savol) + Yozma ish (Qisqa savol + Insho)<br>
            <strong>Tanaffus (15 daqiqa)</strong> → <strong>2-bosqich (60 daqiqa):</strong> O‘qish va grammatika (40 savol).<br>
            Siz yuborgan 26 ta asl savol ham shu imtihon tarkibiga kiritilgan.
          </p>
          <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-top:20px;">
            <button class="btn-primary" data-action="start-exam">1-bosqichni boshlash (100:00)</button>
            <button class="btn-light" data-nav="original">Avval Yuborilgan Sinovni ko‘rish</button>
          </div>
        </div>`;
    }

    if (state.exam.phase === 3) {
      return renderExamResults();
    }

    const activeTab = state.exam.activeTab;
    const phase1Locked = state.exam.phase !== 1;
    const phase2Locked = state.exam.phase !== 2;

    const listeningDone = Object.keys(state.exam.listeningAns).length;
    const readingDone = Object.keys(state.exam.readingAns).length;

    let mainHtml = "";
    let omrHtml = "";

    if (activeTab === "listening") {
      mainHtml = LISTENING.map((q) =>
        renderQuestionCard(q, {
          section: "listening",
          displayNum: q.id,
          selectedIndex: state.exam.listeningAns[q.id],
          showResult: false,
          allowRevealButton: false,
          isRevealed: false,
          modeKey: "exam"
        })
      ).join("");

      omrHtml = buildOmrSidebar("listening", LISTENING, state.exam.listeningAns, "exam");
    } else if (activeTab === "writing") {
      const shorts = WRITING.shortQuestions.filter((w) => w.inExam);
      const essay = WRITING.essays.find((e) => e.inExam);
      mainHtml = `
        <div class="card info-banner" style="margin-bottom:16px;">
          <strong>Yozma ish bo‘limi (50 ball):</strong> Qisqa savol (15 ball) + Insho (35 ball).
          Dastlabki 100 daqiqa ichida Tinglab tushunish va Yozma ish o‘rtasida erkin o‘tishingiz mumkin.
        </div>
        ${shorts.map((w) => renderShortWritingCard(w, state.exam.writingShort, false, "exam")).join("")}
        ${renderEssayEditor(essay, state.exam.essayText, state.exam.selfScores, state.exam.wongoji, "exam", false)}
      `;
      omrHtml = `
        <div class="card omr-panel">
          <h3 style="margin:0 0 8px;font-size:15px;">Yozma ish holati</h3>
          <p style="font-size:13px;color:var(--slate-500);margin:0 0 12px;">
            Qisqa savol: 15 ball<br>Insho: 35 ball (maqsad: 600~700자)<br>
            Hozirgi insho hajmi: <strong>${state.exam.essayText.length}자</strong>
          </p>
          ${buildPhaseControls()}
        </div>`;
    } else if (activeTab === "reading") {
      mainHtml = READING.map((q) =>
        renderQuestionCard(q, {
          section: "reading",
          displayNum: q.id,
          selectedIndex: state.exam.readingAns[q.id],
          showResult: false,
          allowRevealButton: false,
          isRevealed: false,
          modeKey: "exam"
        })
      ).join("");

      omrHtml = buildOmrSidebar("reading", READING, state.exam.readingAns, "exam");
    }

    return `
      <div class="section-tabs no-print">
        <button class="sec-tab ${activeTab === "listening" ? "active" : ""} ${phase1Locked ? "locked" : ""}" data-action="exam-tab" data-tab="listening">
          1. Tinglab tushunish <span class="sec-badge">${listeningDone}/40</span>
        </button>
        <button class="sec-tab ${activeTab === "writing" ? "active" : ""} ${phase1Locked ? "locked" : ""}" data-action="exam-tab" data-tab="writing">
          2. Yozma ish <span class="sec-badge">${state.exam.essayText.length}자</span>
        </button>
        <button class="sec-tab ${activeTab === "reading" ? "active" : ""} ${phase2Locked ? "locked" : ""}" data-action="exam-tab" data-tab="reading">
          3. O‘qish va grammatika <span class="sec-badge">${readingDone}/40</span>
        </button>
        <button class="btn-light" style="margin-left:auto;" data-action="reset-exam">Qaytadan boshlash</button>
      </div>

      <div class="workspace-layout">
        <div>${mainHtml}</div>
        <aside class="no-print">${omrHtml}</aside>
      </div>
    `;
  }

  function buildPhaseControls() {
    if (state.exam.phase === 1) {
      return `
        <button class="btn-warning" style="width:100%;margin-bottom:8px;" data-action="finish-phase1">
          1-bosqichni yakunlash (15 daq tanaffus)
        </button>
        <button class="btn-light" style="width:100%;" data-action="finish-exam-now">
          Imtihonni muddatidan oldin yakunlash
        </button>`;
    }
    return `
      <button class="btn-success" style="width:100%;" data-action="finish-exam-now">
        Imtihonni yakunlash va 150 ballni hisoblash
      </button>`;
  }

  function buildOmrSidebar(section, list, ansObj, modeKey) {
    const answered = list.filter((q) => ansObj[q.id] !== undefined).length;
    return `
      <div class="card omr-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong style="font-size:14.5px;color:var(--heading);">Javob varaqasi</strong>
          <span class="tag tag-orta">${answered} / ${list.length}</span>
        </div>
        <p style="font-size:12px;color:var(--slate-500);margin:6px 0 0;">
          Ko‘chirish uchun alohida vaqt berilmaydi — javobni darhol belgilang.
        </p>
        <div class="omr-grid">
          ${list
            .map((q) => {
              const cls = ansObj[q.id] !== undefined ? "omr-cell answered" : "omr-cell";
              return `<button type="button" class="${cls}" data-action="scroll-q" data-target="qcard-${modeKey}-${section}-${q.id}">${q.id}</button>`;
            })
            .join("")}
        </div>
        ${modeKey === "exam" ? buildPhaseControls() : ""}
      </div>`;
  }

  function renderExamResults() {
    const res = state.exam.lastScore || computeExamScore();
    const tierRows = Object.entries(res.tierStats)
      .map(([k, v]) => {
        const lbl = TIER_LABELS[k];
        return `<tr><td><span class="tag ${lbl.cls}">${lbl.name}</span></td><td>${v.correct} / ${v.total}</td><td><strong>${v.got.toFixed(1)}</strong> / ${v.max.toFixed(1)} ball</td></tr>`;
      })
      .join("");

    const catRows = Object.entries(res.catStats)
      .map(([cat, v]) => {
        const pct = Math.round((v.correct / v.total) * 100);
        return `<tr><td>${escapeHtml(cat)}</td><td>${v.correct} / ${v.total}</td><td><strong>${pct}%</strong></td></tr>`;
      })
      .join("");

    const shorts = WRITING.shortQuestions.filter((w) => w.inExam);
    const essay = WRITING.essays.find((e) => e.inExam);

    return `
      <div class="score-hero">
        <div>
          <div style="font-size:13px;color:#bfdbfe;font-weight:600;">YAKUNIY NATIJA · IV RESPUBLIKA OLIMPIADASI</div>
          <div class="score-big">${res.total} / 150 ball</div>
          <div style="font-size:13.5px;margin-top:6px;opacity:0.9;">
            Eslatma: Teng ballarda yozma ish natijasi (${res.writingScore} ball) ustunlik beradi.
          </div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn-light" data-action="reset-exam">Yangi imtihon boshlash</button>
          <button class="btn-outline" data-nav="practice">Xato yo‘nalishlarni mashq qilish</button>
        </div>
      </div>

      <div class="results-grid">
        <div class="card">
          <div style="font-size:12.5px;color:var(--slate-500);font-weight:700;">TINGLAB TUSHUNISH</div>
          <div style="font-size:26px;font-weight:800;color:var(--heading);margin:4px 0;">${res.listeningScore} / 50 ball</div>
          <div style="font-size:13px;color:var(--slate-700);">${res.listeningCorrect} / 40 ta to‘g‘ri javob</div>
        </div>
        <div class="card">
          <div style="font-size:12.5px;color:var(--slate-500);font-weight:700;">YOZMA ISH</div>
          <div style="font-size:26px;font-weight:800;color:var(--heading);margin:4px 0;">${res.writingScore} / 50 ball</div>
          <div style="font-size:13px;color:var(--slate-700);">Qisqa: ${res.shortScore}/15 · Insho: ${res.essayScore}/35</div>
        </div>
        <div class="card">
          <div style="font-size:12.5px;color:var(--slate-500);font-weight:700;">O‘QISH VA GRAMMATIKA</div>
          <div style="font-size:26px;font-weight:800;color:var(--heading);margin:4px 0;">${res.readingScore} / 50 ball</div>
          <div style="font-size:13px;color:var(--slate-700);">${res.readingCorrect} / 40 ta to‘g‘ri javob</div>
        </div>
      </div>

      <div class="rubric-grid" style="grid-template-columns:1fr 1fr;">
        <div class="card">
          <h3 style="margin:0 0 8px;">Qiyinlik darajalari bo‘yicha natija</h3>
          <table class="guide-table">
            <thead><tr><th>Daraja</th><th>To‘g‘ri</th><th>Ball</th></tr></thead>
            <tbody>${tierRows}</tbody>
          </table>
        </div>
        <div class="card">
          <h3 style="margin:0 0 8px;">Yo‘nalishlar bo‘yicha aniqlik</h3>
          <table class="guide-table">
            <thead><tr><th>Yo‘nalish</th><th>To‘g‘ri</th><th>Foiz</th></tr></thead>
            <tbody>${catRows}</tbody>
          </table>
        </div>
      </div>

      <div class="card" style="margin-bottom:18px;">
        <h3 style="margin:0 0 12px;">Batafsil tahlil: Yozma ish</h3>
        ${shorts.map((w) => renderShortWritingCard(w, state.exam.writingShort, true, "exam")).join("")}
        ${renderEssayEditor(essay, state.exam.essayText, state.exam.selfScores, state.exam.wongoji, "exam", true)}
      </div>

      <h3 style="margin:20px 0 12px;">Batafsil tahlil: Tinglab tushunish (1–40)</h3>
      ${LISTENING.map((q) =>
        renderQuestionCard(q, {
          section: "listening",
          displayNum: q.id,
          selectedIndex: state.exam.listeningAns[q.id],
          showResult: true,
          allowRevealButton: false,
          isRevealed: true,
          modeKey: "exam"
        })
      ).join("")}

      <h3 style="margin:20px 0 12px;">Batafsil tahlil: O‘qish va grammatika (1–40)</h3>
      ${READING.map((q) =>
        renderQuestionCard(q, {
          section: "reading",
          displayNum: q.id,
          selectedIndex: state.exam.readingAns[q.id],
          showResult: true,
          allowRevealButton: false,
          isRevealed: true,
          modeKey: "exam"
        })
      ).join("")}
    `;
  }

  function renderOriginal() {
    const origReading = READING.filter((q) => q.isOriginal).sort((a, b) => a.originalNum - b.originalNum);
    const origShort = WRITING.shortQuestions.filter((w) => w.isOriginal).sort((a, b) => a.originalNum - b.originalNum);
    const origListening = LISTENING.filter((q) => q.isOriginal).sort((a, b) => a.originalNum - b.originalNum);

    let rCorrect = 0;
    origReading.forEach((q) => {
      if (state.original.readingAns[q.id] === q.answer) rCorrect += 1;
    });
    let lCorrect = 0;
    origListening.forEach((q) => {
      if (state.original.listeningAns[q.id] === q.answer) lCorrect += 1;
    });

    return `
      <div class="card" style="margin-bottom:18px;border-left:5px solid var(--cobalt-600);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div>
            <h2 style="margin:0 0 4px;font-size:20px;">Yuborilgan Sinov To‘plami (Asl 26 savol)</h2>
            <p style="margin:0;font-size:13.5px;color:var(--slate-600);">
              Siz tashlagan 14 ta test + 2 ta yozma ish (15–16) + 10 ta tinglab tushunish (듣기) savollari.
              9-savoldagi uzilib qolgan tahlil ham to‘liq tiklangan.
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn-primary" data-action="check-original">
              ${state.original.checked ? "Natijani yangilash" : "Barchasini tekshirish"}
            </button>
            <button class="btn-light" data-action="reset-original">Tozalash</button>
          </div>
        </div>
        ${state.original.checked ? `
          <div class="explanation-box" style="margin-top:12px;">
            <strong>Natija:</strong> O‘qish/Grammatika: <strong>${rCorrect}/${origReading.length}</strong> ·
            Tinglab tushunish: <strong>${lCorrect}/${origListening.length}</strong> ·
            Yozma ish (15–16): pastda namuna javoblar bilan tekshiring.
          </div>` : ""}
      </div>

      <h3 style="margin:18px 0 10px;">I–III bo‘lim. Grammatika, ibora/maqol va matn tahlili (1–14)</h3>
      ${origReading
        .map((q) =>
          renderQuestionCard(q, {
            section: "reading",
            displayNum: q.originalNum,
            selectedIndex: state.original.readingAns[q.id],
            showResult: state.original.checked,
            allowRevealButton: !state.original.checked,
            isRevealed: !!state.practice.revealed[`original-reading-${q.id}`],
            modeKey: "original"
          })
        )
        .join("")}

      <h3 style="margin:22px 0 10px;">IV bo‘lim. Yozma uslub va gapni to‘ldirish (15–16)</h3>
      ${origShort.map((w) => renderShortWritingCard(w, state.original.writingShort, state.original.checked, "original")).join("")}

      <h3 style="margin:22px 0 10px;">Tinglab tushunish sinovi — 듣기 (1–10)</h3>
      ${origListening
        .map((q) =>
          renderQuestionCard(q, {
            section: "listening",
            displayNum: q.originalNum,
            selectedIndex: state.original.listeningAns[q.id],
            showResult: state.original.checked,
            allowRevealButton: !state.original.checked,
            isRevealed: !!state.practice.revealed[`original-listening-${q.id}`],
            modeKey: "original"
          })
        )
        .join("")}
    `;
  }

  function renderPractice() {
    const sec = state.practice.section;
    const tier = state.practice.tier;
    const cat = state.practice.category;

    const catsListening = [...new Set(LISTENING.map((q) => q.category))];
    const catsReading = [...new Set(READING.map((q) => q.category))];
    const activeCats = sec === "listening" ? catsListening : sec === "reading" ? catsReading : [];

    let contentHtml = "";

    if (sec === "writing") {
      contentHtml = `
        <h3 style="margin:10px 0 12px;">Qisqa savol mashqlari (Bo‘sh joyni to‘ldirish · 15 ball uslubi)</h3>
        ${WRITING.shortQuestions.map((w) => renderShortWritingCard(w, state.practice.writingShort, true, "practice")).join("")}
        <h3 style="margin:22px 0 12px;">Insho mashqlari (TOPIK 5–6 daraja · 600~700자 · 35 ball)</h3>
        ${WRITING.essays
          .map((e) =>
            renderEssayEditor(
              e,
              state.practice.essaysText[e.id] || "",
              state.practice.essaySelfScores[e.id] || { content: 10, structure: 6, vocab: 8, style: 4 },
              state.exam.wongoji,
              "practice",
              false
            )
          )
          .join("")}
      `;
    } else {
      const source = sec === "listening" ? LISTENING : READING;
      const filtered = source.filter((q) => {
        if (tier !== "all" && q.tier !== tier) return false;
        if (cat !== "all" && q.category !== cat) return false;
        return true;
      });

      const ansObj = sec === "listening" ? state.practice.listeningAns : state.practice.readingAns;
      contentHtml =
        filtered.length === 0
          ? `<div class="card">Tanlangan filtr bo‘yicha savol topilmadi.</div>`
          : filtered
              .map((q) =>
                renderQuestionCard(q, {
                  section: sec,
                  displayNum: q.id,
                  selectedIndex: ansObj[q.id],
                  showResult: ansObj[q.id] !== undefined,
                  allowRevealButton: ansObj[q.id] === undefined,
                  isRevealed: !!state.practice.revealed[`practice-${sec}-${q.id}`],
                  modeKey: "practice"
                })
              )
              .join("");
    }

    return `
      <div class="card filter-bar no-print">
        <strong style="color:var(--heading);">Mashq filtri:</strong>
        <select class="select-input" data-action="practice-section">
          <option value="listening" ${sec === "listening" ? "selected" : ""}>Tinglab tushunish (40 savol)</option>
          <option value="reading" ${sec === "reading" ? "selected" : ""}>O‘qish va grammatika (40 savol)</option>
          <option value="writing" ${sec === "writing" ? "selected" : ""}>Yozma ish (4 Qisqa + 3 Insho)</option>
        </select>

        ${sec !== "writing" ? `
          <select class="select-input" data-action="practice-tier">
            <option value="all" ${tier === "all" ? "selected" : ""}>Barcha darajalar</option>
            <option value="oson" ${tier === "oson" ? "selected" : ""}>Oson (0,9 ball)</option>
            <option value="orta" ${tier === "orta" ? "selected" : ""}>O‘rta (1,1 ball)</option>
            <option value="qiyin" ${tier === "qiyin" ? "selected" : ""}>Qiyin (1,3 ball)</option>
            <option value="ota_qiyin" ${tier === "ota_qiyin" ? "selected" : ""}>O‘ta qiyin (1,7 ball · TOPIK 5–6)</option>
          </select>

          <select class="select-input" data-action="practice-cat">
            <option value="all" ${cat === "all" ? "selected" : ""}>Barcha savol turlari</option>
            ${activeCats.map((c) => `<option value="${escapeHtml(c)}" ${cat === c ? "selected" : ""}>${escapeHtml(c)}</option>`).join("")}
          </select>
        ` : ""}
        <button class="btn-light" style="margin-left:auto;" data-action="reset-practice">Mashq javoblarini tozalash</button>
      </div>

      ${contentHtml}
    `;
  }

  function renderGuide() {
    return `
      <div class="card" style="margin-bottom:18px;">
        <h2 style="margin:0 0 8px;color:var(--heading);">TOPIK 5–6 daraja uchun Respublika bosqichi strategiyasi</h2>
        <p style="color:var(--slate-700);">
          Mezonga ko‘ra <strong>eng yuqori ball olgan 10 nafar ishtirokchi</strong> saralanadi va ballar teng kelganda
          <strong>Yozma ish natijasi</strong> ustunlik beradi. Sizning darajangiz TOPIK 5–6 bo‘lgani uchun asosiy farqni
          <strong>1,3 va 1,7 ballik (Qiyin / O‘ta qiyin)</strong> savollar hamda <strong>50 ballik Yozma ish</strong> hal qiladi.
        </p>

        <table class="guide-table">
          <thead>
            <tr>
              <th>Bosqich</th>
              <th>Tavsiya etilgan vaqt taqsimoti</th>
              <th>Asosiy fokus</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1-bosqich (100 daqiqa)</strong><br>Tinglash + Yozish</td>
              <td>
                • Tinglab tushunish (40 savol): ~38–40 daqiqa<br>
                • Qisqa savol (15 ball): 8–10 daqiqa<br>
                • Insho (35 ball, 600~700자): 45–50 daqiqa
              </td>
              <td>
                Javoblarni ko‘chirishga alohida vaqt berilmaydi — eshitish davomida darhol blankani to‘ldiring.
                Insho uchun kamida 45 daqiqa saqlab qoling.
              </td>
            </tr>
            <tr>
              <td><strong>Tanaffus (15 daqiqa)</strong></td>
              <td>15 daqiqa dam olish</td>
              <td>Oldingi bosqichdagi savollarni o‘ylab siqilmang; diqqatni 60 daqiqalik O‘qishga jamlang.</td>
            </tr>
            <tr>
              <td><strong>2-bosqich (60 daqiqa)</strong><br>O‘qish va grammatika</td>
              <td>
                • Oson + O‘rta (1–20): 18–20 daqiqa<br>
                • Qiyin + O‘ta qiyin (21–40): 35–38 daqiqa<br>
                • Tekshirish: 2–4 daqiqa
              </td>
              <td>
                21–40-savollar jami <strong>30 ball</strong> (50 dan 60%!). Bir qiyin savolda 3 daqiqadan ko‘p qolib ketmang, belgilab o‘ting.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="rubric-grid" style="grid-template-columns:1fr 1fr;">
        <div class="card">
          <h3 style="margin:0 0 10px;">TOPIK 5–6 Insho va O‘qish uchun muhim qoliplar</h3>
          <table class="guide-table">
            <thead><tr><th>Koreyscha qolip</th><th>Ma’nosi va qo‘llanishi</th></tr></thead>
            <tbody>
              <tr><td class="ko"><strong>-는 추세이다 / -는 경향이 있다</strong></td><td>...tendensiyasi kuzatilmoqda / moyillik bor</td></tr>
              <tr><td class="ko"><strong>-기 마련이다 / -기 십상이다</strong></td><td>tabiiyki ... bo‘ladi / osonlikcha ... sodir bo‘ladi (salbiy)</td></tr>
              <tr><td class="ko"><strong>-는 데 그치지 않고</strong></td><td>...bilan cheklanib qolmay, balki...</td></tr>
              <tr><td class="ko"><strong>양날의 검 / 도마 위에 오르다</strong></td><td>ikki tig‘li qilich / jamoatchilik tanqidi ostiga tushmoq</td></tr>
              <tr><td class="ko"><strong>간과하다 (도외시하다) / 상충하다</strong></td><td>e’tibordan chetda qoldirmoq / o‘zaro zid kelmoq</td></tr>
              <tr><td class="ko"><strong>따라서 ~해야 할 것이다</strong></td><td>shuning uchun ... qilish lozim (insho yakuni)</td></tr>
            </tbody>
          </table>
        </div>

        <div class="card">
          <h3 style="margin:0 0 10px;">Yozma ish (50 ball)da ball yo‘qotmaslik qoidalari</h3>
          <ul class="rubric-list" style="line-height:1.8;">
            <li><strong>Uslub birligi:</strong> Qisqa savolda matn <code>-ㅂ니다/습니다</code> bo‘lsa shu uslubni, ilmiy matn bo‘lsa <code>-ㄴ다/는다</code> (sifatda <code>-다</code>) ni saqlang.</li>
            <li><strong>Inshoda <code>-다/는다</code>:</strong> Aslo <code>-요</code> yoki <code>-습니다</code> aralashtirmang.</li>
            <li><strong>3 ta savolning barchasi:</strong> Inshoda berilgan 3 ta kichik savolning har biriga alohida xatboshi ajrating.</li>
            <li><strong>Ko‘p tomonlama tahlil:</strong> Yechim qismida faqat "odamlar harakat qilishi kerak" demasdan, <em>shaxs (개인) + ta’lim/kompaniya (학교·기업) + davlat (정부·제도)</em> kesimida yozing.</li>
            <li><strong>Hajm:</strong> 600–700 belgi oralig‘ida yozing (600 dan kam bo‘lsa ball kesiladi).</li>
          </ul>
        </div>
      </div>
    `;
  }

  // ==================== IDIOMS, PROVERBS & SAJASEONGEO ====================
  function getFilteredIdioms() {
    const f = state.idioms.filter;
    const q = state.idioms.search.trim().toLowerCase();
    return IDIOMS.filter((item) => {
      if (f === "sokdam" && item.type !== "sokdam") return false;
      if (f === "gwanyong" && item.type !== "gwanyong") return false;
      if (f === "saja" && item.type !== "saja") return false;
      if (f === "topik56" && item.level !== "TOPIK 5–6") return false;
      if (f === "starred" && !state.idioms.starred[item.id]) return false;
      if (f === "unlearned" && state.idioms.learned[item.id]) return false;

      if (q) {
        const hay = `${item.expr} ${item.literal} ${item.uz} ${item.exampleKo} ${item.exampleUz}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function generateIdiomQuiz() {
    let pool = getFilteredIdioms();
    if (pool.length < 4) pool = IDIOMS.slice();

    const shuffled = pool.slice().sort(() => Math.random() - 0.5);
    const picked = shuffled.slice(0, Math.min(10, shuffled.length));

    state.idioms.quizQuestions = picked.map((target, i) => {
      const askMeaning = i % 2 === 0;
      const sameTypePool = IDIOMS.filter((x) => x.id !== target.id && x.type === target.type);
      const distractorSource = sameTypePool.length >= 3 ? sameTypePool : IDIOMS.filter((x) => x.id !== target.id);
      const distractors = distractorSource
        .slice()
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);

      const choices = [target, ...distractors].sort(() => Math.random() - 0.5);
      const ansIdx = choices.findIndex((c) => c.id === target.id);

      return {
        num: i + 1,
        target,
        askMeaning,
        options: choices.map((c) => (askMeaning ? c.uz : c.expr)),
        answer: ansIdx
      };
    });
    state.idioms.quizAnswers = {};
  }

  function renderIdiomsBody() {
    const sub = state.idioms.submode;
    const filtered = getFilteredIdioms();

    if (sub === "dict") {
      if (filtered.length === 0) {
        return `<div class="card">Qidiruv yoki filtr bo‘yicha natija topilmadi. Filtrni o‘zgartirib ko‘ring.</div>`;
      }
      return `
        <div class="idioms-grid">
          ${filtered
            .map((item) => {
              const tInfo = IDIOM_TYPES[item.type] || { label: item.type, cls: "tag-cat" };
              const isStar = !!state.idioms.starred[item.id];
              const isDone = !!state.idioms.learned[item.id];
              return `
                <article class="card idiom-card ${isDone ? "learned" : ""}">
                  <div>
                    <div class="idiom-head">
                      <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        <span class="tag ${tInfo.cls}">${tInfo.label}</span>
                        <span class="tag ${item.level === "TOPIK 5–6" ? "tag-ota" : "tag-cat"}">${escapeHtml(item.level)}</span>
                      </div>
                      <div style="display:flex;gap:6px;" class="no-print">
                        <button type="button" class="icon-btn" title="Koreyscha eshitish" data-action="speak-idiom" data-iid="${item.id}">🔊</button>
                        <button type="button" class="icon-btn ${isStar ? "starred" : ""}" title="Muhimga saqlash" data-action="star-idiom" data-iid="${item.id}">${isStar ? "★" : "☆"}</button>
                        <button type="button" class="icon-btn ${isDone ? "done" : ""}" title="Yodladim deb belgilash" data-action="learn-idiom" data-iid="${item.id}">${isDone ? "✓ Yodlandi" : "Yodladim"}</button>
                      </div>
                    </div>
                    <div class="idiom-expr ko">${escapeHtml(item.expr)}</div>
                    <div class="idiom-literal">So‘zma-so‘z: ${escapeHtml(item.literal)}</div>
                  </div>

                  <div class="idiom-meaning">${escapeHtml(item.uz)}</div>

                  <div class="idiom-example">
                    <div class="ex-ko ko">예) ${escapeHtml(item.exampleKo)}</div>
                    <div class="ex-uz">${escapeHtml(item.exampleUz)}</div>
                  </div>
                </article>`;
            })
            .join("")}
        </div>`;
    }

    if (sub === "flashcard") {
      let deck = filtered;
      if (state.idioms.fcShuffledIds && state.idioms.fcShuffledIds.length > 0) {
        const map = new Map(filtered.map((x) => [x.id, x]));
        const ordered = state.idioms.fcShuffledIds.map((id) => map.get(id)).filter(Boolean);
        if (ordered.length === filtered.length) deck = ordered;
      }

      if (deck.length === 0) {
        return `<div class="card">Ushbu filtrda kartochkalar yo‘q. Yuqoridan boshqa turni tanlang.</div>`;
      }
      const idx = Math.min(state.idioms.fcIndex, deck.length - 1);
      const item = deck[idx];
      const tInfo = IDIOM_TYPES[item.type];
      const isStar = !!state.idioms.starred[item.id];
      const isDone = !!state.idioms.learned[item.id];
      const flipped = state.idioms.fcFlipped;

      return `
        <div class="flashcard-wrap">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span style="font-size:13.5px;font-weight:700;color:var(--slate-700);">Kartochka: ${idx + 1} / ${deck.length}</span>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn-light" data-action="fc-shuffle">🔀 Aralashtirish</button>
              <button type="button" class="icon-btn" data-action="speak-idiom" data-iid="${item.id}">🔊 Eshitish</button>
            </div>
          </div>

          <div class="flashcard-box ${flipped ? "flipped" : ""}" data-action="fc-flip">
            <div style="display:flex;gap:8px;justify-content:center;">
              <span class="tag ${tInfo.cls}">${tInfo.label}</span>
              <span class="tag ${item.level === "TOPIK 5–6" ? "tag-ota" : "tag-cat"}">${escapeHtml(item.level)}</span>
            </div>

            <div class="fc-expr ko">${escapeHtml(item.expr)}</div>

            ${!flipped ? `
              <div class="ko" style="font-size:15.5px;color:var(--slate-700);max-width:560px;">
                예) ${escapeHtml(item.exampleKo)}
              </div>
              <div class="fc-hint">Ma’nosi va tarjimasini ko‘rish uchun kartochkani bosing ↻</div>
            ` : `
              <div class="idiom-meaning" style="max-width:580px;width:100%;text-align:left;margin-bottom:10px;">
                <strong>Ma’nosi:</strong> ${escapeHtml(item.uz)}<br>
                <span style="font-size:12.5px;color:var(--slate-500);font-weight:500;">So‘zma-so‘z: ${escapeHtml(item.literal)}</span>
              </div>
              <div class="idiom-example" style="max-width:580px;width:100%;text-align:left;">
                <div class="ex-ko ko">예) ${escapeHtml(item.exampleKo)}</div>
                <div class="ex-uz">${escapeHtml(item.exampleUz)}</div>
              </div>
            `}
          </div>

          <div class="fc-controls">
            <button type="button" class="btn-light" data-action="fc-prev">← Oldingi</button>
            <div style="display:flex;gap:8px;">
              <button type="button" class="icon-btn ${isStar ? "starred" : ""}" data-action="star-idiom" data-iid="${item.id}">
                ${isStar ? "★ Saqlangan" : "☆ Muhimga saqlash"}
              </button>
              <button type="button" class="icon-btn ${isDone ? "done" : ""}" data-action="learn-idiom" data-iid="${item.id}">
                ${isDone ? "✓ Yodlandi" : "✓ Yodladim deb belgilash"}
              </button>
            </div>
            <button type="button" class="btn-primary" data-action="fc-next">Keyingi →</button>
          </div>
        </div>`;
    }

    // Quiz submode
    if (state.idioms.quizQuestions.length === 0) {
      generateIdiomQuiz();
    }
    const qs = state.idioms.quizQuestions;
    const ans = state.idioms.quizAnswers;
    const answeredCount = Object.keys(ans).length;
    let correctCount = 0;
    qs.forEach((q) => {
      if (ans[q.num] === q.answer) correctCount += 1;
    });
    const circles = ["①", "②", "③", "④"];

    return `
      <div class="card info-banner" style="margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div>
          <strong>Tezkor Blits-Test (10 ta tasodifiy savol)</strong>
          <div style="font-size:13px;color:var(--slate-700);">
            Belgilandi: <strong>${answeredCount} / ${qs.length}</strong> · To‘g‘ri javoblar: <strong style="color:var(--emerald-600);">${correctCount}</strong>
          </div>
        </div>
        <button type="button" class="btn-primary btn-sm" data-action="new-idiom-quiz">🔄 Yangi 10 talik test tuzish</button>
      </div>

      ${qs
        .map((q) => {
          const tInfo = IDIOM_TYPES[q.target.type];
          const sel = ans[q.num];
          const done = sel !== undefined;
          return `
            <article class="card question-card">
              <div class="q-header">
                <div class="q-num">
                  <span>${q.num}-savol</span>
                  <span class="tag ${tInfo.cls}">${tInfo.label}</span>
                  <span class="tag ${q.target.level === "TOPIK 5–6" ? "tag-ota" : "tag-cat"}">${escapeHtml(q.target.level)}</span>
                </div>
              </div>
              <div class="q-prompt">
                ${q.askMeaning
                  ? `Quyidagi koreys iborasi / maqolining o‘zbekcha ma’nosini toping:`
                  : `Quyidagi ma’no va vaziyatga eng mos keladigan koreys iborasi / maqolini toping:`}
              </div>
              <div class="passage-box ${q.askMeaning ? "ko" : ""}">
                ${q.askMeaning
                  ? `<strong>${escapeHtml(q.target.expr)}</strong><br><span style="font-size:14px;color:var(--slate-700);">예) ${escapeHtml(q.target.exampleKo)}</span>`
                  : `<strong>Ma’nosi:</strong> ${escapeHtml(q.target.uz)}<br><span style="font-size:13.5px;color:var(--slate-600);">Misol: ${escapeHtml(q.target.exampleUz)}</span>`}
              </div>

              <div class="options-list">
                ${q.options
                  .map((opt, oIdx) => {
                    let cls = "option-btn";
                    if (done) {
                      if (oIdx === q.answer) cls += " correct";
                      else if (oIdx === sel) cls += " wrong";
                    }
                    return `
                      <button type="button" class="${cls}" data-action="pick-idiom-quiz" data-qnum="${q.num}" data-idx="${oIdx}">
                        <span class="option-num">${oIdx + 1}</span>
                        <span class="${q.askMeaning ? "" : "ko"}">${escapeHtml(opt)}</span>
                      </button>`;
                  })
                  .join("")}
              </div>

              ${done ? `
                <div class="explanation-box">
                  <strong>To‘g‘ri javob: ${circles[q.answer]} — <span class="ko">${escapeHtml(q.target.expr)}</span></strong><br>
                  Ma’nosi: ${escapeHtml(q.target.uz)} (<em>So‘zma-so‘z: ${escapeHtml(q.target.literal)}</em>)<br>
                  <span class="ko">예) ${escapeHtml(q.target.exampleKo)}</span> — ${escapeHtml(q.target.exampleUz)}
                </div>` : ""}
            </article>`;
        })
        .join("")}
    `;
  }

  function renderIdioms() {
    const sub = state.idioms.submode;
    const f = state.idioms.filter;
    const totalCount = IDIOMS.length;
    const sokdamCount = IDIOMS.filter((x) => x.type === "sokdam").length;
    const gwanCount = IDIOMS.filter((x) => x.type === "gwanyong").length;
    const sajaCount = IDIOMS.filter((x) => x.type === "saja").length;
    const starCount = Object.keys(state.idioms.starred).filter((k) => state.idioms.starred[k]).length;
    const learnedCount = Object.keys(state.idioms.learned).filter((k) => state.idioms.learned[k]).length;

    return `
      <div class="card" style="margin-bottom:16px;">
        <div class="idiom-toolbar">
          <div>
            <h2 style="margin:0 0 4px;font-size:20px;color:var(--heading);">Olimpiada va TOPIK 4–6: Maqollar, Iboralar va 사자성어</h2>
            <div style="font-size:13px;color:var(--slate-600);">
              Jami baza: <strong>${totalCount} ta</strong> · Yodlanganlar: <strong style="color:var(--emerald-600);">${learnedCount} / ${totalCount}</strong> · Saqlanganlar (★): <strong>${starCount}</strong>
            </div>
          </div>

          <div class="idiom-submodes no-print">
            <button type="button" class="submode-btn ${sub === "dict" ? "active" : ""}" data-action="idiom-submode" data-sub="dict">📖 Lug‘at (${totalCount})</button>
            <button type="button" class="submode-btn ${sub === "flashcard" ? "active" : ""}" data-action="idiom-submode" data-sub="flashcard">🗂 Flashcard</button>
            <button type="button" class="submode-btn ${sub === "quiz" ? "active" : ""}" data-action="idiom-submode" data-sub="quiz">⚡ Blits-Test</button>
          </div>
        </div>

        <div class="chip-bar no-print">
          <button type="button" class="chip-btn ${f === "all" ? "active" : ""}" data-action="idiom-filter" data-filter="all">Barchasi (${totalCount})</button>
          <button type="button" class="chip-btn ${f === "sokdam" ? "active" : ""}" data-action="idiom-filter" data-filter="sokdam">속담 · Maqollar (${sokdamCount})</button>
          <button type="button" class="chip-btn ${f === "gwanyong" ? "active" : ""}" data-action="idiom-filter" data-filter="gwanyong">관용어 · Iboralar (${gwanCount})</button>
          <button type="button" class="chip-btn ${f === "saja" ? "active" : ""}" data-action="idiom-filter" data-filter="saja">사자성어 · 4 iyeroglif (${sajaCount})</button>
          <button type="button" class="chip-btn ${f === "topik56" ? "active" : ""}" data-action="idiom-filter" data-filter="topik56">TOPIK 5–6</button>
          <button type="button" class="chip-btn ${f === "starred" ? "active" : ""}" data-action="idiom-filter" data-filter="starred">★ Saqlanganlar (${starCount})</button>
          <button type="button" class="chip-btn ${f === "unlearned" ? "active" : ""}" data-action="idiom-filter" data-filter="unlearned">Yodlanmaganlar (${totalCount - learnedCount})</button>
        </div>

        ${sub === "dict" ? `
          <div class="no-print">
            <input
              type="search"
              class="search-input"
              style="width:100%;"
              placeholder="Koreyscha yoki o‘zbekcha qidiring (masalan: 소 잃고, 귀가 얇다, 역지사지, ikki o‘t, hamkorlik...)"
              value="${escapeHtml(state.idioms.search)}"
              data-action="idiom-search"
            />
          </div>` : ""}
      </div>

      <div id="idioms-results-area">
        ${renderIdiomsBody()}
      </div>
    `;
  }

  // ==================== 2025 REAL OLYMPIAD (III) ====================
  function compute2025ReadingScore() {
    let score = 0;
    let correct = 0;
    REAL2025.reading.forEach((q) => {
      if (state.real2025.readingAns[q.id] === q.answer) {
        score += q.points;
        correct += 1;
      }
    });
    return { score: Number(score.toFixed(1)), correct };
  }

  function renderReal2025() {
    const tab = state.real2025.tab;
    const rDone = Object.keys(state.real2025.readingAns).length;
    const lDone = Object.keys(state.real2025.listeningAns).length;
    const rStats = compute2025ReadingScore();

    let bodyHtml = "";

    if (tab === "reading") {
      const mainQs = REAL2025.reading
        .map((q) =>
          renderQuestionCard(
            { ...q, category: q.category || "O‘qish" },
            {
              section: "reading",
              displayNum: q.id,
              selectedIndex: state.real2025.readingAns[q.id],
              showResult: state.real2025.checkedReading,
              allowRevealButton: !state.real2025.checkedReading,
              isRevealed: !!state.practice.revealed[`real2025-reading-${q.id}`],
              modeKey: "real2025"
            }
          )
        )
        .join("");

      const sidebar = `
        <div class="card omr-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:14.5px;color:var(--heading);">2025 O‘qish blankasi</strong>
            <span class="tag tag-orta">${rDone} / 40</span>
          </div>
          ${state.real2025.checkedReading ? `
            <div class="explanation-box" style="margin-top:10px;">
              <strong>Natija: ${rStats.score} / 50 ball</strong><br>
              To‘g‘ri javoblar: ${rStats.correct} / 40
            </div>` : ""}
          <div class="omr-grid">
            ${REAL2025.reading
              .map((q) => {
                let cls = "omr-cell";
                const sel = state.real2025.readingAns[q.id];
                if (state.real2025.checkedReading) {
                  if (sel === q.answer) cls += " correct";
                  else if (sel !== undefined) cls += " wrong";
                } else if (sel !== undefined) {
                  cls += " answered";
                }
                return `<button type="button" class="${cls}" data-action="scroll-q" data-target="qcard-real2025-reading-${q.id}">${q.id}</button>`;
              })
              .join("")}
          </div>
          <button type="button" class="btn-primary" style="width:100%;margin-bottom:8px;" data-action="r25-check-reading">
            ${state.real2025.checkedReading ? "Natijani yangilash" : "O‘qish (1–40) ni tekshirish"}
          </button>
          <button type="button" class="btn-light" style="width:100%;" data-action="r25-reset-reading">
            Javoblarni tozalash
          </button>
        </div>`;

      bodyHtml = `<div class="workspace-layout"><div>${mainQs}</div><aside class="no-print">${sidebar}</aside></div>`;
    } else if (tab === "writing") {
      bodyHtml = `
        <div class="card info-banner" style="margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <strong>2025-yilgi Yozma ish (50 ball):</strong> 1-savol SMS (15 ball) + 2-savol Insho (35 ball · 600~700자).
          </div>
          <button type="button" class="btn-primary btn-sm" data-action="r25-check-writing">
            ${state.real2025.checkedWriting ? "Namuna javoblarni yashirish" : "1-savolni tekshirish va tahlil"}
          </button>
        </div>
        ${renderShortWritingCard(REAL2025.writing.short, state.real2025.writingShort, state.real2025.checkedWriting, "r25")}
        ${renderEssayEditor(REAL2025.writing.essay, state.real2025.essayText, state.real2025.selfScores, state.exam.wongoji, "r25", state.real2025.checkedWriting)}
      `;
    } else if (tab === "listening") {
      const lCards = REAL2025.listening
        .map((q) =>
          renderQuestionCard(
            { ...q, category: "2025 Tinglash" },
            {
              section: "listening",
              displayNum: q.id,
              selectedIndex: state.real2025.listeningAns[q.id],
              showResult: false,
              allowRevealButton: false,
              isRevealed: false,
              modeKey: "real2025"
            }
          )
        )
        .join("");

      const lSidebar = `
        <div class="card omr-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:14.5px;color:var(--heading);">2025 Tinglash blankasi</strong>
            <span class="tag tag-orta">${lDone} / 40</span>
          </div>
          <p style="font-size:12px;color:var(--slate-500);margin:6px 0 0;">
            Asl papkada 2025-yilgi audio fayl va kalit berilmagan. Agar audiongiz bo‘lsa, shu blankaga belgilab borishingiz mumkin.
          </p>
          <div class="omr-grid">
            ${REAL2025.listening
              .map((q) => {
                const cls = state.real2025.listeningAns[q.id] !== undefined ? "omr-cell answered" : "omr-cell";
                return `<button type="button" class="${cls}" data-action="scroll-q" data-target="qcard-real2025-listening-${q.id}">${q.id}</button>`;
              })
              .join("")}
          </div>
          <button type="button" class="btn-light" style="width:100%;" data-action="r25-reset-listening">
            Tinglash javoblarini tozalash
          </button>
        </div>`;

      bodyHtml = `
        <div class="card rules-note" style="margin-top:0;margin-bottom:16px;">
          <strong>Eslatma:</strong> Siz yuklagan <code>koreys t 2025_files</code> papkasida 1–40 tinglash savollarining rasmli varaqalari bor, lekin audio va kaliti yo‘q.
          Savollar va 9–11-rasmlar to‘liq ko‘chirildi — audiongiz bo‘lsa shu yerda belgilab yechishingiz mumkin.
        </div>
        <div class="workspace-layout"><div>${lCards}</div><aside class="no-print">${lSidebar}</aside></div>`;
    } else if (tab === "scans") {
      const pIdx = Math.min(Math.max(1, state.real2025.scanPage), REAL2025.pages.length);
      const pageObj = REAL2025.pages[pIdx - 1];
      bodyHtml = `
        <div class="card scan-viewer-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
            <button type="button" class="btn-light" data-action="r25-scan-prev">← Oldingi sahifa</button>
            <strong style="color:var(--heading);">${pIdx} / ${REAL2025.pages.length} — ${escapeHtml(pageObj.title)}</strong>
            <button type="button" class="btn-primary btn-sm" data-action="r25-scan-next">Keyingi sahifa →</button>
          </div>

          <div class="scan-thumbs no-print">
            ${REAL2025.pages
              .map(
                (p) => `<button type="button" class="chip-btn ${p.num === pIdx ? "active" : ""}" data-action="r25-scan-pick" data-pnum="${p.num}">${p.num}</button>`
              )
              .join("")}
          </div>

          <img class="scan-page-img" src="${escapeHtml(pageObj.src)}" alt="${escapeHtml(pageObj.title)}" />
        </div>`;
    }

    return `
      <div class="card" style="margin-bottom:16px;border-left:5px solid var(--navy-800);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">
          <div>
            <div style="font-size:12px;font-weight:700;color:var(--cobalt-600);">${escapeHtml(REAL2025.meta.korTitle)}</div>
            <h2 style="margin:2px 0 6px;font-size:20px;color:var(--heading);">${escapeHtml(REAL2025.meta.title)}</h2>
            <p style="margin:0;font-size:13.5px;color:var(--slate-600);">${escapeHtml(REAL2025.meta.note)}</p>
          </div>
        </div>
      </div>

      <div class="section-tabs no-print">
        <button type="button" class="sec-tab ${tab === "reading" ? "active" : ""}" data-action="r25-tab" data-tab="reading">
          2-qism: O‘qish (1–40) <span class="sec-badge">${rDone}/40</span>
        </button>
        <button type="button" class="sec-tab ${tab === "writing" ? "active" : ""}" data-action="r25-tab" data-tab="writing">
          1-qism: Yozma ish (50 ball) <span class="sec-badge">${state.real2025.essayText.length}자</span>
        </button>
        <button type="button" class="sec-tab ${tab === "listening" ? "active" : ""}" data-action="r25-tab" data-tab="listening">
          1-qism: Tinglash (1–40) <span class="sec-badge">${lDone}/40</span>
        </button>
        <button type="button" class="sec-tab ${tab === "scans" ? "active" : ""}" data-action="r25-tab" data-tab="scans">
          Asl sahifalar (20 ta skan)
        </button>
      </div>

      ${bodyHtml}
    `;
  }

  // ==================== RENDER CONTROLLER ====================
  function render() {
    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-view") === state.view);
    });
    updateTimerUI();

    const main = document.getElementById("main-content");
    if (state.view === "home") main.innerHTML = renderHome();
    else if (state.view === "exam") main.innerHTML = renderExam();
    else if (state.view === "original") main.innerHTML = renderOriginal();
    else if (state.view === "real2025") main.innerHTML = renderReal2025();
    else if (state.view === "practice") main.innerHTML = renderPractice();
    else if (state.view === "idioms") main.innerHTML = renderIdioms();
    else if (state.view === "guide") main.innerHTML = renderGuide();
  }

  // ==================== EVENT DELEGATION ====================
  document.addEventListener("click", (e) => {
    const navBtn = e.target.closest("[data-nav], .nav-btn");
    if (navBtn) {
      const targetView = navBtn.getAttribute("data-view") || navBtn.getAttribute("data-nav");
      if (targetView) {
        stopAudio();
        state.view = targetView;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    const actionEl = e.target.closest("[data-action]");
    if (!actionEl) return;
    const action = actionEl.getAttribute("data-action");

    if (action === "go-exam-start") {
      state.view = "exam";
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (action === "start-exam") {
      resetExam();
    } else if (action === "reset-exam") {
      if (confirm("Imtihonni boshidan boshlaysizmi? Hozirgi javoblar tozalanadi.")) {
        resetExam();
      }
    } else if (action === "exam-tab") {
      const tab = actionEl.getAttribute("data-tab");
      if (state.exam.phase === 1 && tab === "reading") {
        alert("2-bosqich (O‘qish va grammatika) dastlabki 100 daqiqa va 15 daqiqalik tanaffusdan so‘ng ochiladi. Agar tayyor bo‘lsangiz, '1-bosqichni yakunlash' tugmasini bosing.");
        return;
      }
      if (state.exam.phase === 2 && (tab === "listening" || tab === "writing")) {
        alert("2-bosqichda faqat O‘qish va grammatika bo‘limi faol.");
        return;
      }
      stopAudio();
      state.exam.activeTab = tab;
      render();
    } else if (action === "finish-phase1") {
      stopAudio();
      openBreakModal();
    } else if (action === "finish-exam-now") {
      if (confirm("Imtihonni yakunlab, 150 ballik yakuniy natijani hisoblaymizmi?")) {
        finishExam();
      }
    } else if (action === "pick-option") {
      const mode = actionEl.getAttribute("data-mode");
      const section = actionEl.getAttribute("data-section");
      const qid = Number(actionEl.getAttribute("data-qid"));
      const idx = Number(actionEl.getAttribute("data-idx"));
      if (mode === "exam") {
        if (section === "listening") state.exam.listeningAns[qid] = idx;
        else state.exam.readingAns[qid] = idx;
      } else if (mode === "original") {
        if (section === "listening") state.original.listeningAns[qid] = idx;
        else state.original.readingAns[qid] = idx;
      } else if (mode === "practice") {
        if (section === "listening") state.practice.listeningAns[qid] = idx;
        else state.practice.readingAns[qid] = idx;
      } else if (mode === "real2025") {
        if (section === "listening") state.real2025.listeningAns[qid] = idx;
        else state.real2025.readingAns[qid] = idx;
      }
      saveState();
      render();
    } else if (action === "play-audio") {
      const key = actionEl.getAttribute("data-key");
      const parts = key.split("-");
      const qid = Number(parts[parts.length - 1]);
      const q = LISTENING.find((item) => item.id === qid);
      if (q) playDialogue(key, q.script);
    } else if (action === "toggle-script") {
      const targetId = actionEl.getAttribute("data-target");
      const el = document.getElementById(targetId);
      if (el) el.classList.toggle("hidden");
    } else if (action === "reveal-answer") {
      const key = actionEl.getAttribute("data-key");
      state.practice.revealed[key] = !state.practice.revealed[key];
      render();
    } else if (action === "scroll-q") {
      const target = document.getElementById(actionEl.getAttribute("data-target"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (action === "toggle-wongoji") {
      state.exam.wongoji = !state.exam.wongoji;
      saveState();
      render();
    } else if (action === "check-original") {
      state.original.checked = true;
      saveState();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (action === "reset-original") {
      state.original = { readingAns: {}, listeningAns: {}, writingShort: {}, checked: false };
      saveState();
      render();
    } else if (action === "reset-practice") {
      state.practice.listeningAns = {};
      state.practice.readingAns = {};
      state.practice.revealed = {};
      saveState();
      render();
    } else if (action === "idiom-submode") {
      stopAudio();
      state.idioms.submode = actionEl.getAttribute("data-sub");
      state.idioms.fcIndex = 0;
      state.idioms.fcFlipped = false;
      if (state.idioms.submode === "quiz" && state.idioms.quizQuestions.length === 0) {
        generateIdiomQuiz();
      }
      render();
    } else if (action === "idiom-filter") {
      state.idioms.filter = actionEl.getAttribute("data-filter");
      state.idioms.fcIndex = 0;
      state.idioms.fcFlipped = false;
      state.idioms.fcShuffledIds = null;
      if (state.idioms.submode === "quiz") {
        generateIdiomQuiz();
      }
      render();
    } else if (action === "star-idiom") {
      e.stopPropagation();
      const iid = actionEl.getAttribute("data-iid");
      state.idioms.starred[iid] = !state.idioms.starred[iid];
      saveState();
      render();
    } else if (action === "learn-idiom") {
      e.stopPropagation();
      const iid = actionEl.getAttribute("data-iid");
      state.idioms.learned[iid] = !state.idioms.learned[iid];
      saveState();
      render();
    } else if (action === "speak-idiom") {
      e.stopPropagation();
      const iid = actionEl.getAttribute("data-iid");
      const item = IDIOMS.find((x) => x.id === iid);
      if (item) {
        const cleanExpr = item.expr.replace(/\s*\([^)]*\)/g, "");
        playDialogue(`idiom-${iid}`, [
          { speaker: "아나운서", text: cleanExpr },
          { speaker: "아나운서", text: item.exampleKo }
        ]);
      }
    } else if (action === "fc-flip") {
      state.idioms.fcFlipped = !state.idioms.fcFlipped;
      const area = document.getElementById("idioms-results-area");
      if (area) area.innerHTML = renderIdiomsBody();
    } else if (action === "fc-prev") {
      const len = getFilteredIdioms().length;
      if (len > 0) {
        state.idioms.fcIndex = (state.idioms.fcIndex - 1 + len) % len;
        state.idioms.fcFlipped = false;
        const area = document.getElementById("idioms-results-area");
        if (area) area.innerHTML = renderIdiomsBody();
      }
    } else if (action === "fc-next") {
      const len = getFilteredIdioms().length;
      if (len > 0) {
        state.idioms.fcIndex = (state.idioms.fcIndex + 1) % len;
        state.idioms.fcFlipped = false;
        const area = document.getElementById("idioms-results-area");
        if (area) area.innerHTML = renderIdiomsBody();
      }
    } else if (action === "fc-shuffle") {
      const list = getFilteredIdioms().map((x) => x.id).sort(() => Math.random() - 0.5);
      state.idioms.fcShuffledIds = list;
      state.idioms.fcIndex = 0;
      state.idioms.fcFlipped = false;
      const area = document.getElementById("idioms-results-area");
      if (area) area.innerHTML = renderIdiomsBody();
    } else if (action === "new-idiom-quiz") {
      generateIdiomQuiz();
      const area = document.getElementById("idioms-results-area");
      if (area) area.innerHTML = renderIdiomsBody();
    } else if (action === "pick-idiom-quiz") {
      const qnum = Number(actionEl.getAttribute("data-qnum"));
      const idx = Number(actionEl.getAttribute("data-idx"));
      if (state.idioms.quizAnswers[qnum] === undefined) {
        state.idioms.quizAnswers[qnum] = idx;
        const area = document.getElementById("idioms-results-area");
        if (area) area.innerHTML = renderIdiomsBody();
      }
    } else if (action === "r25-tab") {
      state.real2025.tab = actionEl.getAttribute("data-tab");
      saveState();
      render();
    } else if (action === "r25-check-reading") {
      state.real2025.checkedReading = true;
      saveState();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (action === "r25-reset-reading") {
      state.real2025.readingAns = {};
      state.real2025.checkedReading = false;
      saveState();
      render();
    } else if (action === "r25-check-writing") {
      state.real2025.checkedWriting = !state.real2025.checkedWriting;
      saveState();
      render();
    } else if (action === "r25-reset-listening") {
      state.real2025.listeningAns = {};
      saveState();
      render();
    } else if (action === "r25-scan-prev") {
      state.real2025.scanPage = Math.max(1, state.real2025.scanPage - 1);
      saveState();
      render();
    } else if (action === "r25-scan-next") {
      state.real2025.scanPage = Math.min(REAL2025.pages.length, state.real2025.scanPage + 1);
      saveState();
      render();
    } else if (action === "r25-scan-pick") {
      state.real2025.scanPage = Number(actionEl.getAttribute("data-pnum"));
      saveState();
      render();
    }
  });

  document.addEventListener("input", (e) => {
    const el = e.target;
    const action = el.getAttribute("data-action");
    if (!action) return;

    if (action === "short-input") {
      const prefix = el.getAttribute("data-prefix");
      const wid = el.getAttribute("data-wid");
      const bidx = Number(el.getAttribute("data-bidx"));
      const targetObj =
        prefix === "exam"
          ? state.exam.writingShort
          : prefix === "original"
          ? state.original.writingShort
          : prefix === "r25"
          ? state.real2025.writingShort
          : state.practice.writingShort;
      if (!targetObj[wid]) targetObj[wid] = ["", ""];
      targetObj[wid][bidx] = el.value;
      saveState();
    } else if (action === "essay-input") {
      const prefix = el.getAttribute("data-prefix");
      const eid = el.getAttribute("data-eid");
      const val = el.value;
      if (prefix === "exam") state.exam.essayText = val;
      else if (prefix === "r25") state.real2025.essayText = val;
      else state.practice.essaysText[eid] = val;

      const withSpaces = val.length;
      const noSpaces = val.replace(/\s/g, "").length;
      const spEl = document.getElementById(`cnt-spaces-${prefix}-${eid}`);
      const nspEl = document.getElementById(`cnt-nospaces-${prefix}-${eid}`);
      const barEl = document.getElementById(`cnt-bar-${prefix}-${eid}`);
      if (spEl) spEl.textContent = `${withSpaces}자`;
      if (nspEl) nspEl.textContent = `${noSpaces}자`;
      if (barEl) {
        barEl.style.width = `${Math.min(100, Math.round((withSpaces / 700) * 100))}%`;
        barEl.style.background =
          withSpaces >= 600 && withSpaces <= 720
            ? "var(--emerald-600)"
            : withSpaces > 720
            ? "var(--amber-500)"
            : "var(--cobalt-600)";
      }
      saveState();
    } else if (action === "self-score") {
      const prefix = el.getAttribute("data-prefix");
      const eid = el.getAttribute("data-eid");
      const field = el.getAttribute("data-field");
      let obj;
      if (prefix === "exam") obj = state.exam.selfScores;
      else if (prefix === "r25") obj = state.real2025.selfScores;
      else {
        if (!state.practice.essaySelfScores[eid]) {
          state.practice.essaySelfScores[eid] = { content: 10, structure: 6, vocab: 8, style: 4 };
        }
        obj = state.practice.essaySelfScores[eid];
      }
      obj[field] = Number(el.value);
      const labelSpan = el.previousElementSibling.querySelector("span:last-child");
      const maxMap = { content: 12, structure: 8, vocab: 10, style: 5 };
      if (labelSpan) labelSpan.textContent = `${el.value} / ${maxMap[field]}`;
      const totEl = document.getElementById(`self-total-${prefix}-${eid}`);
      if (totEl) {
        const tot = Number(obj.content) + Number(obj.structure) + Number(obj.vocab) + Number(obj.style);
        totEl.textContent = `${tot} / 35 ball`;
      }
      saveState();
    } else if (action === "idiom-search") {
      state.idioms.search = el.value;
      const area = document.getElementById("idioms-results-area");
      if (area) area.innerHTML = renderIdiomsBody();
    }
  });

  document.addEventListener("change", (e) => {
    const el = e.target;
    const action = el.getAttribute("data-action");
    if (!action) return;

    if (action === "audio-rate") {
      state.audio.rate = Number(el.value);
      updateAudioBars();
    } else if (action === "practice-section") {
      stopAudio();
      state.practice.section = el.value;
      state.practice.category = "all";
      render();
    } else if (action === "practice-tier") {
      state.practice.tier = el.value;
      render();
    } else if (action === "practice-cat") {
      state.practice.category = el.value;
      render();
    }
  });

  document.getElementById("go-home-btn").addEventListener("click", () => {
    stopAudio();
    state.view = "home";
    render();
  });

  const themeBtn = document.getElementById("theme-toggle-btn");
  function syncThemeButton() {
    if (!themeBtn) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    themeBtn.textContent = isDark ? "☀️ Kunduzgi" : "🌙 Tungi";
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (isDark) {
        document.documentElement.removeAttribute("data-theme");
        try { localStorage.setItem("koreys_olimpiada_theme", "light"); } catch (e) {}
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        try { localStorage.setItem("koreys_olimpiada_theme", "dark"); } catch (e) {}
      }
      syncThemeButton();
    });
    syncThemeButton();
  }

  document.getElementById("print-btn").addEventListener("click", () => {
    window.print();
  });

  document.getElementById("start-reading-phase-btn").addEventListener("click", () => {
    startPhase2();
  });

  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = () => getKoreanVoice();
  }

  loadState();
  render();
})();
