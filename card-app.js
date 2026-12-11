/* ============================================================
   Huma's Birthday Card — Luxury Interactive Engine
   ============================================================ */
(() => {
  const PASSCODE = "2004";
  const STEPS = ["lock", "greeting", "lanterns", "candle", "bouquet", "moments", "letter", "finale"];

  const MEMORIES = [
    {
      src: "assets/images/huma-1.jpg",
      caption: "Your smile lights up my whole world 💗",
      secret: "Jab bhi tum muskurati ho, aisa lagta hai poori duniya ki saari khushiyan mere paas aa gayi hain. Always keep smiling, meri jaan. 🥹❤️",
    },
    {
      src: "assets/images/huma-2.jpg",
      caption: "The most beautiful view in my world ✨",
      secret: "Log khoobsurat jagahon par jaate hain sukoon dhoondhne, aur mera sukoon sirf tumhein dekh kar mil jata hai. 💫💗",
    },
    {
      src: "assets/images/huma-3.jpg",
      caption: "Every moment with you becomes magic 🌸",
      secret: "Tumhare saath guzra hua har chhota sa lamha meri zindagi ki sabse qeemti yaad ban jata hai. ✨🤍",
    },
    {
      src: "assets/images/huma-7.jpg",
      caption: "You make every day feel like a dream 💫",
      secret: "Tum meri woh dua ho jo bina maange bhi har roz mere dil se nikalti hai. Allah tumhein hamesha khush rakhe. 🤲🏻💕",
    },
    {
      src: "assets/images/huma-8.jpg",
      caption: "Turning ordinary moments into forever 💖",
      secret: "Chaahe waqt jaisa bhi ho, tumhara haath thaam kar har safar aasaan lagta hai. You are my favourite place. 🫂❤️",
    },
    {
      src: "assets/images/huma-6.jpg",
      caption: "My favourite person, my whole heart ❤️",
      secret: "3 November 2023 se le kar aaj tak — aur aane wale har kal tak — mera dil sirf tumhare naam hai, Huma. ♾️💗",
    },
  ];

  const LETTER_BLOCKS = [
    {
      type: "salutation",
      text: "To My Favourite Person, My Beautiful Huma! ❤️🥹",
    },
    {
      type: "lead",
      text: "Happy Birthday, Meri Jaan! 🎀🎂",
    },
    {
      type: "para",
      text: "Today isn't just your birthday; it's the day Allah blessed this world with someone who would one day become the most beautiful part of my life. ❤️🌍",
    },
    {
      type: "para",
      text: "Huma, tum meri zindagi ka woh khoobsurat ehsaas ho jise main lafzon mein kabhi mukammal bayan nahi kar sakta. Tumhari ek muskurahat mere poore din ko khoobsurat bana deti hai, aur tumhari awaaz mere dil ko woh sukoon deti hai jo duniya ki kisi aur cheez mein nahi milta. 🥹🫀",
    },
    {
      type: "quote",
      text: "You are my favourite thought in the morning, my sweetest feeling throughout the day, and my most beautiful prayer before I sleep. 🌙💕",
    },
    {
      type: "para",
      text: "Meri jaan, meri dua hai ke Allah tumhari zindagi ka har aane wala din pehle se zyada khoobsurat banaye. Tumhari aankhon mein kabhi gham ke aansu na hon, tumhare chehre ki muskurahat kabhi kam na ho, aur tumhein zindagi ki har woh khushi naseeb ho jiski tum haqdar ho. Ameen! 🤲🏻🤍",
    },
    {
      type: "para",
      text: "Main yeh wada nahi karta ke zindagi mein kabhi mushkilein nahi aayengi, lekin itna wada zaroor karta hoon ke main har mushkil mein tumhara saath dene ki poori koshish karunga. 🫂❤️",
    },
    {
      type: "quote",
      text: "If I could give you one thing in this world, I would give you the ability to see yourself through my eyes, so you could understand how precious, beautiful, and irreplaceable you are to me. 🥺💗",
    },
    {
      type: "para",
      text: "I loved you yesterday, I love you even more today, and I hope to spend every tomorrow finding new reasons to love you. ❤️🦋",
    },
    {
      type: "stanza",
      text: "Happy Birthday, Meri Huma! 🎂\nHappy Birthday, Meri Jaan! ❤️\nHappy Birthday, Meri Sabse Khoobsurat Dua! 🤲🏻",
    },
    {
      type: "para",
      text: "I love you beyond words, beyond distance, and beyond what any message could ever express. 🥹❤️",
    },
  ];

  let currentStep = "lock";
  let sfxCtx = null;

  /* -------------------- Ambient Particles & Stars -------------------- */
  const ambientParticles = document.getElementById("ambientParticles");
  if (ambientParticles) {
    const glyphs = ["♥", "♡", "💗", "✨"];
    for (let i = 0; i < 22; i++) {
      const el = document.createElement("span");
      const isBokeh = i % 3 === 0;
      el.className = isBokeh ? "bg-bokeh" : "bg-heart";
      if (!isBokeh) {
        el.textContent = glyphs[i % glyphs.length];
        el.style.fontSize = `${13 + (i % 4) * 6}px`;
      } else {
        const sz = `${12 + (i % 4) * 8}px`;
        el.style.width = sz;
        el.style.height = sz;
      }
      el.style.left = `${(i * 4.7 + Math.random() * 4) % 98}%`;
      el.style.animationDuration = `${10 + (i % 6) * 2.3}s`;
      el.style.animationDelay = `${-(i * 1.15)}s`;
      el.style.setProperty("--drift", `${(i % 2 === 0 ? 1 : -1) * (18 + (i % 5) * 7)}px`);
      el.style.setProperty("--rot", `${(i % 2 === 0 ? 1 : -1) * (14 + i)}deg`);
      ambientParticles.appendChild(el);
    }
  }

  const twilightStars = document.getElementById("twilightStars");
  if (twilightStars) {
    for (let i = 0; i < 48; i++) {
      const star = document.createElement("span");
      star.className = "tw-star";
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 85}%`;
      star.style.animationDelay = `${Math.random() * 2.5}s`;
      twilightStars.appendChild(star);
    }
  }

  /* -------------------- Canvas: Confetti, Petals & Tap Sparkles -------------------- */
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const COLORS = ["#ff5e96", "#ffb3cf", "#f4c55b", "#c7a6ff", "#76dfb9", "#ffffff"];
  const PETAL_COLORS = ["#e01e4f", "#ff477e", "#ff85a8", "#ffb3c6"];
  let particles = [];
  let rafId = null;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function ensureAnim() {
    if (!rafId && ctx) rafId = requestAnimationFrame(tickCanvas);
  }

  function burst(count, x, y) {
    if (!ctx) return;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.8 + Math.random() * 6.8;
      particles.push({
        type: "confetti",
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.6,
        size: 5 + Math.random() * 7,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rot: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.25,
        circle: Math.random() > 0.55,
        life: 1,
        decay: 0.006,
      });
    }
    ensureAnim();
  }

  function rainPetals(count = 18) {
    if (!ctx) return;
    for (let i = 0; i < count; i++) {
      particles.push({
        type: "petal",
        x: Math.random() * canvas.width,
        y: -12 - Math.random() * 50,
        vx: (Math.random() - 0.5) * 2.2,
        vy: 1.8 + Math.random() * 2.2,
        size: 8 + Math.random() * 6,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        rot: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.12,
        life: 1.3,
        decay: 0.004,
      });
    }
    ensureAnim();
  }

  function rainConfetti(count = 32) {
    if (!ctx) return;
    for (let i = 0; i < count; i++) {
      particles.push({
        type: "confetti",
        x: Math.random() * canvas.width,
        y: -15 - Math.random() * 80,
        vx: (Math.random() - 0.5) * 1.8,
        vy: 1.6 + Math.random() * 2.5,
        size: 5 + Math.random() * 6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rot: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.14,
        circle: Math.random() > 0.5,
        life: 1.25,
        decay: 0.0045,
      });
    }
    ensureAnim();
  }

  function tapSparkle(x, y) {
    if (!ctx) return;
    for (let i = 0; i < 7; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 1.2 + Math.random() * 2.8;
      particles.push({
        type: "confetti",
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 0.8,
        size: 3 + Math.random() * 3.5,
        color: i % 2 === 0 ? "#f9d678" : "#ff78ab",
        rot: 0,
        spin: 0.2,
        circle: true,
        life: 0.65,
        decay: 0.025,
      });
    }
    ensureAnim();
  }

  document.addEventListener("pointerdown", (e) => {
    tapSparkle(e.clientX, e.clientY);
  });

  function tickCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.type === "petal" ? 0.03 : 0.11;
      if (p.type === "petal") p.vx += Math.sin(p.y * 0.03) * 0.06;
      p.vx *= 0.992;
      p.rot += p.spin;
      p.life -= p.decay;
      if (p.y > canvas.height + 30 || p.life <= 0) return false;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.min(1, Math.max(0, p.life));
      ctx.fillStyle = p.color;
      if (p.type === "petal") {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.7, p.size * 0.42, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.circle) {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, (p.size * 2) / 3);
      }
      ctx.restore();
      return true;
    });

    if (particles.length > 0) {
      rafId = requestAnimationFrame(tickCanvas);
    } else {
      rafId = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  /* -------------------- Sound Effects & Romantic Soundtrack -------------------- */
  function getSfxCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!sfxCtx) sfxCtx = new AC();
    if (sfxCtx.state === "suspended") sfxCtx.resume().catch(() => {});
    return sfxCtx;
  }

  function playPopSound(pitch = 420) {
    const ac = getSfxCtx();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(115, now + 0.09);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  function playNote(freq) {
    const ac = getSfxCtx();
    if (!ac) return;
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.44);
  }

  function playChime() {
    const ac = getSfxCtx();
    if (!ac) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const start = ac.currentTime + idx * 0.08;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.12, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.36);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(start);
      osc.stop(start + 0.38);
    });
  }

  const audio = document.getElementById("birthdayAudio");
  const musicBtn = document.getElementById("musicToggleBtn");
  let isMusicPlaying = false;

  function updateMusicUI(playing) {
    isMusicPlaying = playing;
    if (!musicBtn) return;
    musicBtn.classList.toggle("is-playing", playing);
    musicBtn.setAttribute("aria-pressed", String(playing));
  }

  function startMusic() {
    if (!audio || isMusicPlaying) return;
    audio.volume = 0.72;
    audio.play().then(() => updateMusicUI(true)).catch(() => updateMusicUI(false));
  }

  function toggleMusic() {
    if (!audio) return;
    if (isMusicPlaying) {
      audio.pause();
      updateMusicUI(false);
    } else {
      audio.volume = 0.72;
      audio.play().then(() => updateMusicUI(true)).catch(() => {});
    }
  }

  if (musicBtn) musicBtn.addEventListener("click", toggleMusic);

  /* -------------------- Step Navigation & Constellation -------------------- */
  const screens = Array.from(document.querySelectorAll(".step-screen"));
  const backBtn = document.getElementById("globalBackBtn");
  const stepBadge = document.getElementById("stepBadge");
  const constDots = Array.from(document.querySelectorAll("#stepConstellation .const-dot"));

  function updateStepBadge() {
    if (!stepBadge) return;
    if (currentStep === "lanterns") {
      stepBadge.textContent = `${litCount} / ${lanternSlots.length} lit`;
      stepBadge.classList.remove("is-hidden");
    } else if (currentStep === "bouquet") {
      stepBadge.textContent = `${bloomedNotes} / ${loveChips.length} bloomed`;
      stepBadge.classList.remove("is-hidden");
    } else if (currentStep === "moments") {
      stepBadge.textContent = `${unlockedMemories.size} / ${MEMORIES.length} unlocked`;
      stepBadge.classList.remove("is-hidden");
    } else {
      stepBadge.classList.add("is-hidden");
    }
  }

  function goToStep(stepName) {
    const nextIdx = STEPS.indexOf(stepName);
    if (nextIdx === -1) return;

    if (currentStep === "candle" && stepName !== "candle") {
      stopMicListening();
      document.body.classList.remove("wish-mode");
    }

    currentStep = stepName;
    screens.forEach((screen) => {
      screen.classList.toggle("is-active", screen.dataset.step === stepName);
    });

    constDots.forEach((dot, idx) => {
      dot.classList.toggle("is-done", idx < nextIdx);
      dot.classList.toggle("is-current", idx === nextIdx);
    });

    if (backBtn) backBtn.classList.toggle("is-hidden", stepName === "lock");
    updateStepBadge();
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (stepName === "greeting") rainConfetti(32);
    if (stepName === "moments") {
      renderMemoryCard();
      if (unlockedMemories.size === MEMORIES.length) startJourneyCounter();
    }
  }

  if (backBtn) {
    backBtn.addEventListener("click", () => {
      const idx = STEPS.indexOf(currentStep);
      if (idx > 0) goToStep(STEPS[idx - 1]);
    });
  }

  /* -------------------- STEP 1: PASSCODE LOCK -------------------- */
  const pinBoxes = Array.from(document.querySelectorAll("#pinBoxes .pin-box"));
  const pinWrap = document.getElementById("pinBoxes");
  const lockShell = document.querySelector(".lock-shell");
  const lockStatus = document.getElementById("lockStatus");
  const numpad = document.getElementById("numpad");
  let pinValue = "";
  let unlocked = false;

  function renderPin() {
    pinBoxes.forEach((box, idx) => {
      const ch = pinValue[idx] || "";
      box.textContent = ch;
      box.classList.toggle("is-filled", Boolean(ch));
    });
  }

  function handlePinSubmit() {
    if (pinValue === PASSCODE) {
      unlocked = true;
      if (lockShell) lockShell.classList.add("is-unlocked");
      if (lockStatus) {
        lockStatus.textContent = "Unlock ho gaya! Surprise khul raha hai… 💗";
        lockStatus.classList.add("ok");
      }
      playChime();
      startMusic();
      burst(95, window.innerWidth / 2, window.innerHeight * 0.35);
      window.setTimeout(() => goToStep("greeting"), 720);
    } else {
      if (lockStatus) {
        lockStatus.textContent = "Thoda galat laga… hint dekho (2004) 💗";
        lockStatus.classList.remove("ok");
      }
      if (pinWrap) {
        pinWrap.classList.remove("shake");
        void pinWrap.offsetWidth;
        pinWrap.classList.add("shake");
      }
      window.setTimeout(() => {
        pinValue = "";
        renderPin();
      }, 360);
    }
  }

  function pushDigit(digit) {
    if (unlocked || pinValue.length >= 4) return;
    playPopSound(520 + pinValue.length * 60);
    pinValue += digit;
    if (lockStatus) lockStatus.textContent = "";
    renderPin();
    if (pinValue.length === 4) window.setTimeout(handlePinSubmit, 140);
  }

  if (numpad) {
    numpad.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn || unlocked) return;
      const num = btn.dataset.num;
      const action = btn.dataset.action;
      if (num !== undefined) pushDigit(num);
      else if (action === "back") {
        pinValue = pinValue.slice(0, -1);
        renderPin();
      } else if (action === "clear") {
        pinValue = "";
        if (lockStatus) lockStatus.textContent = "";
        renderPin();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (currentStep !== "lock" || unlocked) return;
    if (/^[0-9]$/.test(e.key)) pushDigit(e.key);
    else if (e.key === "Backspace") {
      pinValue = pinValue.slice(0, -1);
      renderPin();
    } else if (e.key === "Escape") {
      pinValue = "";
      renderPin();
    }
  });

  /* -------------------- STEP 2: INTERACTIVE BUBU & DUDU + DODGE NO -------------------- */
  const buddiesStage = document.getElementById("buddiesStage");
  const yesBtn = document.getElementById("excitedYesBtn");
  const noBtn = document.getElementById("excitedNoBtn");
  const choiceArena = document.getElementById("choiceArena");
  const noPhrases = ["No 🙈", "Pakka? 😜", "Nahi! 🥺", "Try again 😝", "Hmm… 🤭", "Still no? 🙈"];
  let noClicks = 0;

  if (buddiesStage) {
    buddiesStage.addEventListener("click", () => {
      buddiesStage.classList.remove("is-poked");
      void buddiesStage.offsetWidth;
      buddiesStage.classList.add("is-poked");
      playNote(659.25);
      const rect = buddiesStage.getBoundingClientRect();
      burst(28, rect.left + rect.width / 2, rect.top + rect.height * 0.45);
      window.setTimeout(() => buddiesStage.classList.remove("is-poked"), 250);
    });
  }

  function rectsOverlap(x1, y1, w1, h1, x2, y2, w2, h2, pad = 14) {
    return !(x1 + w1 + pad <= x2 || x2 + w2 + pad <= x1 || y1 + h1 + pad <= y2 || y2 + h2 + pad <= y1);
  }

  function dodgeNoButton() {
    if (!noBtn || !choiceArena) return;
    const areaW = choiceArena.clientWidth;
    const areaH = choiceArena.clientHeight;
    const noW = noBtn.offsetWidth;
    const noH = noBtn.offsetHeight;
    const maxX = Math.max(10, areaW - noW - 10);
    const maxY = Math.max(10, areaH - noH - 10);

    const yesX = yesBtn ? yesBtn.offsetLeft : 26;
    const yesY = yesBtn ? yesBtn.offsetTop : 34;
    const yesW = yesBtn ? yesBtn.offsetWidth : 122;
    const yesH = yesBtn ? yesBtn.offsetHeight : 48;

    let x = maxX;
    let y = yesY;
    let tries = 0;
    do {
      x = 10 + Math.random() * Math.max(1, maxX - 10);
      y = 10 + Math.random() * Math.max(1, maxY - 10);
      tries++;
    } while (rectsOverlap(x, y, noW, noH, yesX, yesY, yesW, yesH) && tries < 50);

    noBtn.style.right = "auto";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
    noClicks++;
    noBtn.textContent = noPhrases[noClicks % noPhrases.length];
    playPopSound(360);
  }

  function proceedFromGreeting() {
    playChime();
    burst(60, window.innerWidth / 2, window.innerHeight * 0.58);
    goToStep("lanterns");
  }

  if (noBtn) {
    noBtn.addEventListener("click", dodgeNoButton);
    noBtn.addEventListener("mouseenter", dodgeNoButton);
  }

  if (yesBtn) yesBtn.addEventListener("click", proceedFromGreeting);

  /* -------------------- STEP 3: LIGHT 4 WISHING LANTERNS (H-U-M-A) -------------------- */
  const lanternSlots = Array.from(document.querySelectorAll(".lantern-slot"));
  const lanternDone = document.getElementById("lanternDone");
  const lanternSub = document.getElementById("lanternSub");
  const lanternsContinueBtn = document.getElementById("lanternsContinueBtn");
  const LANTERN_NOTES = [523.25, 659.25, 783.99, 1046.5];
  let litCount = 0;

  lanternSlots.forEach((slot) => {
    const btn = slot.querySelector(".sky-lantern");
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (slot.classList.contains("is-lit")) return;
      slot.classList.add("is-lit");
      playNote(LANTERN_NOTES[litCount % LANTERN_NOTES.length]);
      litCount++;

      const rect = btn.getBoundingClientRect();
      burst(36, rect.left + rect.width / 2, rect.top + rect.height * 0.45);
      updateStepBadge();

      if (litCount < lanternSlots.length) {
        if (lanternSub) lanternSub.textContent = `${lanternSlots.length - litCount} lantern aur baaki hain ✨`;
      } else {
        if (lanternSub) lanternSub.textContent = "Aasmaan poora roshan ho gaya, Huma! 🏮💗";
        window.setTimeout(() => {
          playChime();
          rainConfetti(32);
          if (lanternDone) lanternDone.classList.remove("is-hidden");
        }, 650);
      }
    });
  });

  if (lanternsContinueBtn) lanternsContinueBtn.addEventListener("click", () => goToStep("candle"));

  /* -------------------- STEP 4: BLOW THE CANDLE -------------------- */
  const candleStage = document.getElementById("candleStage");
  const micBlowBtn = document.getElementById("micBlowBtn");
  const tapBlowBtn = document.getElementById("tapBlowBtn");
  const micMeter = document.getElementById("micMeter");
  const micMeterFill = document.getElementById("micMeterFill");
  const candleControls = document.getElementById("candleControls");
  const wishReveal = document.getElementById("wishReveal");
  const candleNextWrap = document.getElementById("candleNextWrap");
  const candleContinueBtn = document.getElementById("candleContinueBtn");

  let candleBlown = false;
  let micStream = null;
  let micAudioCtx = null;
  let micRaf = null;

  function stopMicListening() {
    if (micRaf) {
      cancelAnimationFrame(micRaf);
      micRaf = null;
    }
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    if (micAudioCtx) {
      micAudioCtx.close().catch(() => {});
      micAudioCtx = null;
    }
    if (micBlowBtn) {
      micBlowBtn.classList.remove("is-listening");
      const label = micBlowBtn.querySelector("span");
      if (label) label.textContent = "🌬️ Blow into the mic";
    }
    if (micMeter) micMeter.classList.add("is-hidden");
  }

  function extinguishCandle() {
    if (candleBlown) return;
    candleBlown = true;
    stopMicListening();

    if (candleStage) candleStage.classList.add("is-blown");
    document.body.classList.add("wish-mode");
    playChime();
    burst(110, window.innerWidth / 2, window.innerHeight * 0.42);

    if (candleControls) candleControls.classList.add("is-hidden");
    window.setTimeout(() => {
      if (wishReveal) wishReveal.classList.remove("is-hidden");
      if (candleNextWrap) candleNextWrap.classList.remove("is-hidden");
    }, 420);
  }

  async function startMicBlow() {
    if (candleBlown) return;
    if (micStream) {
      stopMicListening();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (tapBlowBtn) tapBlowBtn.textContent = "Mic unavailable — tap here to blow the candle 🕯️";
      return;
    }

    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AC = window.AudioContext || window.webkitAudioContext;
      micAudioCtx = new AC();
      const source = micAudioCtx.createMediaStreamSource(micStream);
      const analyser = micAudioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      if (micBlowBtn) {
        micBlowBtn.classList.add("is-listening");
        const label = micBlowBtn.querySelector("span");
        if (label) label.textContent = "Listening… blow now! 🌬️";
      }
      if (micMeter) micMeter.classList.remove("is-hidden");

      const startedAt = performance.now();
      let loudFrames = 0;

      function pollMic() {
        if (!micStream || candleBlown) return;
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        const avg = sum / data.length;
        const pct = Math.min(100, Math.round((avg / 65) * 100));
        if (micMeterFill) micMeterFill.style.width = `${Math.max(5, pct)}%`;

        if (performance.now() - startedAt > 300 && avg > 34) {
          loudFrames++;
          if (loudFrames >= 5) {
            extinguishCandle();
            return;
          }
        } else {
          loudFrames = Math.max(0, loudFrames - 1);
        }
        micRaf = requestAnimationFrame(pollMic);
      }
      micRaf = requestAnimationFrame(pollMic);
    } catch (err) {
      stopMicListening();
      if (tapBlowBtn) tapBlowBtn.textContent = "Mic allow nahi hua — yahaan tap karke phoonk maaro 🕯️";
    }
  }

  if (micBlowBtn) micBlowBtn.addEventListener("click", startMicBlow);
  if (tapBlowBtn) tapBlowBtn.addEventListener("click", extinguishCandle);
  if (candleStage) {
    candleStage.addEventListener("click", extinguishCandle);
    candleStage.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        extinguishCandle();
      }
    });
  }

  if (candleContinueBtn) {
    candleContinueBtn.addEventListener("click", () => {
      document.body.classList.remove("wish-mode");
      goToStep("bouquet");
    });
  }

  /* -------------------- STEP 5: TAP-TO-OPEN LOVE JAR & CHITTIYAN -------------------- */
  const bouquetTapBtn = document.getElementById("bouquetTapBtn");
  const bouquetPrompt = document.getElementById("bouquetPrompt");
  const bouquetTapTag = document.getElementById("bouquetTapTag");
  const bouquetContinueBtn = document.getElementById("bouquetContinueBtn");
  const jarLaunchChitti = document.getElementById("jarLaunchChitti");
  const jarScrollItems = Array.from(document.querySelectorAll(".jar-scroll-item"));
  const loveChips = Array.from(document.querySelectorAll(".love-chip"));
  const BOUQUET_SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
  let jarCapOpened = false;
  let bloomedNotes = 0;

  if (bouquetTapBtn) {
    bouquetTapBtn.addEventListener("click", () => {
      const rect = bouquetTapBtn.getBoundingClientRect();
      const mouthX = rect.left + rect.width / 2;
      const mouthY = rect.top + 56;

      // 1st tap: Pop open the Jar Cap!
      if (!jarCapOpened) {
        jarCapOpened = true;
        bouquetTapBtn.classList.add("cap-open");
        bouquetTapBtn.classList.remove("is-blooming");
        void bouquetTapBtn.offsetWidth;
        bouquetTapBtn.classList.add("is-blooming");

        playPopSound(540);
        playChime();
        burst(55, mouthX, mouthY);
        rainPetals(14);

        if (bouquetTapTag) bouquetTapTag.textContent = "Pull Chitti (0/6) 💌";
        if (bouquetPrompt) bouquetPrompt.textContent = "Cap khul gaya! Ab jar par tap karke chittiyan nikalo 💌✨";
        return;
      }

      if (bloomedNotes >= loveChips.length) return;

      const idx = bloomedNotes;
      const chip = loveChips[idx];
      if (chip) chip.classList.add("is-bloomed");
      const innerScroll = jarScrollItems[idx];
      if (innerScroll) innerScroll.classList.add("is-pulled");

      if (jarLaunchChitti) {
        jarLaunchChitti.classList.remove("is-launching");
        void jarLaunchChitti.offsetWidth;
        jarLaunchChitti.classList.add("is-launching");
      }

      playNote(BOUQUET_SCALE[idx % BOUQUET_SCALE.length]);
      bloomedNotes++;
      updateStepBadge();

      bouquetTapBtn.classList.remove("is-blooming");
      void bouquetTapBtn.offsetWidth;
      bouquetTapBtn.classList.add("is-blooming");

      burst(32, mouthX, mouthY - 12);
      rainPetals(18);

      if (bloomedNotes < loveChips.length) {
        if (bouquetTapTag) bouquetTapTag.textContent = `Pull Chitti (${bloomedNotes}/6) 💌`;
        if (bouquetPrompt) bouquetPrompt.textContent = `${loveChips.length - bloomedNotes} aur pyaari chittiyan andar hain — tap karo ✨`;
      } else {
        bouquetTapBtn.classList.add("all-bloomed");
        if (bouquetPrompt) bouquetPrompt.textContent = "Sab 6 love chittiyan nikal aayin, Huma! 💌💗";
        window.setTimeout(() => {
          playChime();
          rainPetals(30);
          burst(65, mouthX, mouthY - 24);
          if (bouquetContinueBtn) bouquetContinueBtn.classList.remove("is-hidden");
        }, 420);
      }
    });
  }

  if (bouquetContinueBtn) {
    bouquetContinueBtn.addEventListener("click", () => goToStep("moments"));
  }

  /* -------------------- STEP 6: LUXURY 3D MEMORY VAULT -------------------- */
  const vaultStage = document.getElementById("vaultStage");
  const vaultCard3d = document.getElementById("vaultCard3d");
  const vaultPhoto = document.getElementById("vaultPhoto");
  const polaroidIndexTag = document.getElementById("polaroidIndexTag");
  const unveilFlash = document.getElementById("unveilFlash");
  const mysteryVeil = document.getElementById("mysteryVeil");
  const veilTitle = document.getElementById("veilTitle");
  const vaultCaption = document.getElementById("vaultCaption");
  const flipTip = document.getElementById("flipTip");
  const backHeading = document.getElementById("backHeading");
  const backSecretText = document.getElementById("backSecretText");
  const flipBackBtn = document.getElementById("flipBackBtn");
  const zoomVaultBtn = document.getElementById("zoomVaultBtn");
  const memoryOrbsEl = document.getElementById("memoryOrbs");
  const vaultProgressLabel = document.getElementById("vaultProgressLabel");
  const vaultProgressCount = document.getElementById("vaultProgressCount");
  const vaultProgressFill = document.getElementById("vaultProgressFill");
  const memoriesPrompt = document.getElementById("memoriesPrompt");
  const prevPhotoBtn = document.getElementById("prevPhotoBtn");
  const nextPhotoBtn = document.getElementById("nextPhotoBtn");
  const journeyCard = document.getElementById("journeyCard");
  const momentsContinueBtn = document.getElementById("momentsContinueBtn");

  const photoModal = document.getElementById("photoModal");
  const closePhotoModal = document.getElementById("closePhotoModal");
  const modalPhotoImg = document.getElementById("modalPhotoImg");
  const modalPhotoCaption = document.getElementById("modalPhotoCaption");

  let activeMemIdx = 0;
  let unlockedMemories = new Set();

  function renderOrbs() {
    if (!memoryOrbsEl) return;
    memoryOrbsEl.innerHTML = "";
    MEMORIES.forEach((mem, idx) => {
      const orb = document.createElement("button");
      orb.type = "button";
      const done = unlockedMemories.has(idx);
      orb.className = "mem-orb" + (idx === activeMemIdx ? " is-current" : "") + (done ? " is-unlocked" : "");
      orb.setAttribute("aria-label", `Memory ${idx + 1}`);
      if (done) {
        const img = document.createElement("img");
        img.src = mem.src;
        img.alt = "";
        orb.appendChild(img);
      } else {
        orb.textContent = String(idx + 1);
      }
      orb.addEventListener("click", () => {
        activeMemIdx = idx;
        renderMemoryCard();
      });
      memoryOrbsEl.appendChild(orb);
    });
  }

  function renderMemoryCard() {
    const mem = MEMORIES[activeMemIdx];
    const isUnlocked = unlockedMemories.has(activeMemIdx);

    if (vaultCard3d) {
      vaultCard3d.classList.remove("is-flipped");
      vaultCard3d.style.transform = "";
      vaultCard3d.classList.toggle("is-unveiled", isUnlocked);
    }
    if (polaroidIndexTag) polaroidIndexTag.textContent = `0${activeMemIdx + 1} / 0${MEMORIES.length}`;
    if (vaultPhoto) {
      vaultPhoto.src = mem.src;
      vaultPhoto.alt = mem.caption;
    }
    if (veilTitle) veilTitle.textContent = `Memory #${activeMemIdx + 1}`;
    if (mysteryVeil) mysteryVeil.classList.toggle("is-gone", isUnlocked);
    if (vaultCaption) vaultCaption.textContent = isUnlocked ? mem.caption : "A hidden smile awaits inside… ✨";
    if (flipTip) flipTip.classList.toggle("is-hidden", !isUnlocked);
    if (backHeading) backHeading.textContent = `Memory #${activeMemIdx + 1}`;
    if (backSecretText) backSecretText.textContent = mem.secret;

    const count = unlockedMemories.size;
    if (vaultProgressCount) vaultProgressCount.textContent = `${count} / ${MEMORIES.length}`;
    if (vaultProgressFill) vaultProgressFill.style.width = `${Math.round((count / MEMORIES.length) * 100)}%`;
    if (vaultProgressLabel) {
      vaultProgressLabel.textContent = count === MEMORIES.length
        ? "✨ Milestone unlocked below!"
        : "🔒 Unlock all 6 memories for our milestone secret";
    }

    renderOrbs();
    updateStepBadge();
  }

  function unlockCurrentMemory() {
    if (unlockedMemories.has(activeMemIdx)) return;
    unlockedMemories.add(activeMemIdx);
    playNote(587.33 + activeMemIdx * 70);
    const rect = vaultCard3d ? vaultCard3d.getBoundingClientRect() : { left: 0, top: 0, width: window.innerWidth, height: 300 };
    burst(46, rect.left + rect.width / 2, rect.top + rect.height * 0.45);
    rainPetals(10);

    if (vaultCard3d) {
      vaultCard3d.classList.remove("is-popping");
      void vaultCard3d.offsetWidth;
      vaultCard3d.classList.add("is-popping");
    }
    if (unveilFlash) {
      unveilFlash.classList.remove("is-flashing");
      void unveilFlash.offsetWidth;
      unveilFlash.classList.add("is-flashing");
    }

    renderMemoryCard();

    if (unlockedMemories.size === MEMORIES.length) {
      if (memoriesPrompt) memoriesPrompt.textContent = "Sab 6 yaadein unlock ho gayi! Neeche dekho 💗";
      window.setTimeout(() => {
        playChime();
        rainConfetti(42);
        if (journeyCard) journeyCard.classList.remove("is-hidden");
        if (momentsContinueBtn) momentsContinueBtn.classList.remove("is-hidden");
        startJourneyCounter();
      }, 450);
    } else {
      const left = MEMORIES.length - unlockedMemories.size;
      if (memoriesPrompt) memoriesPrompt.textContent = `Card tap karke secret note padho ↻ · ${left} memory aur baaki ✨`;
    }
  }

  // Touch swipe left/right support on the 3D Memory stage
  if (vaultStage) {
    let swipeStartX = null;
    vaultStage.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) swipeStartX = e.touches[0].clientX;
    }, { passive: true });
    vaultStage.addEventListener("touchend", (e) => {
      if (swipeStartX === null) return;
      const dx = e.changedTouches[0].clientX - swipeStartX;
      swipeStartX = null;
      if (Math.abs(dx) > 55) {
        activeMemIdx = dx < 0
          ? (activeMemIdx + 1) % MEMORIES.length
          : (activeMemIdx - 1 + MEMORIES.length) % MEMORIES.length;
        renderMemoryCard();
      }
    }, { passive: true });
  }

  if (vaultCard3d) {
    vaultCard3d.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      if (!unlockedMemories.has(activeMemIdx)) {
        unlockCurrentMemory();
      } else {
        vaultCard3d.style.transform = "";
        vaultCard3d.classList.toggle("is-flipped");
        playPopSound(560);
      }
    });

    // Subtle 3D parallax tilt when unflipped
    vaultCard3d.addEventListener("pointermove", (e) => {
      if (vaultCard3d.classList.contains("is-flipped") || e.pointerType === "touch") return;
      const rect = vaultCard3d.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      vaultCard3d.style.transform = `rotateY(${nx * 10}deg) rotateX(${-ny * 10}deg)`;
    });

    vaultCard3d.addEventListener("pointerleave", () => {
      if (!vaultCard3d.classList.contains("is-flipped")) vaultCard3d.style.transform = "";
    });
  }

  if (flipBackBtn && vaultCard3d) {
    flipBackBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      vaultCard3d.classList.remove("is-flipped");
    });
  }

  if (zoomVaultBtn) {
    zoomVaultBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const mem = MEMORIES[activeMemIdx];
      if (!photoModal || !modalPhotoImg || !modalPhotoCaption) return;
      modalPhotoImg.src = mem.src;
      modalPhotoImg.alt = mem.caption;
      modalPhotoCaption.textContent = mem.caption;
      photoModal.classList.remove("is-hidden");
    });
  }

  if (prevPhotoBtn) {
    prevPhotoBtn.addEventListener("click", () => {
      activeMemIdx = (activeMemIdx - 1 + MEMORIES.length) % MEMORIES.length;
      renderMemoryCard();
    });
  }

  if (nextPhotoBtn) {
    nextPhotoBtn.addEventListener("click", () => {
      // Jump to next locked memory if available, otherwise next in sequence
      const nextLocked = MEMORIES.findIndex((_, i) => !unlockedMemories.has(i) && i !== activeMemIdx);
      activeMemIdx = nextLocked !== -1 && !unlockedMemories.has((activeMemIdx + 1) % MEMORIES.length)
        ? (activeMemIdx + 1) % MEMORIES.length
        : (nextLocked !== -1 ? nextLocked : (activeMemIdx + 1) % MEMORIES.length);
      renderMemoryCard();
    });
  }

  if (closePhotoModal && photoModal) {
    closePhotoModal.addEventListener("click", () => photoModal.classList.add("is-hidden"));
    photoModal.addEventListener("click", (e) => {
      if (e.target === photoModal) photoModal.classList.add("is-hidden");
    });
  }

  if (momentsContinueBtn) momentsContinueBtn.addEventListener("click", () => goToStep("letter"));

  /* Live Journey Counter (Since 3 Nov 2023) */
  const journeyFields = Array.from(document.querySelectorAll("#journeyCard [data-unit]"));
  let journeyInterval = null;

  function updateJourneyValues() {
    const start = new Date(2023, 10, 3, 0, 0, 0).getTime();
    const totalSeconds = Math.max(0, Math.floor((Date.now() - start) / 1000));
    const minutes = Math.floor(totalSeconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const now = new Date();
    let months = (now.getFullYear() - 2023) * 12 + (now.getMonth() - 10);
    if (now.getDate() < 3) months = Math.max(0, months - 1);

    const map = { years: Math.floor(months / 12), months, days, hours, minutes, seconds: totalSeconds };
    journeyFields.forEach((node) => {
      const val = map[node.dataset.unit];
      if (val !== undefined) node.textContent = val.toLocaleString("en-IN");
    });
  }

  function startJourneyCounter() {
    updateJourneyValues();
    if (!journeyInterval) journeyInterval = window.setInterval(updateJourneyValues, 1000);
  }

  /* -------------------- STEP 7: WAX-SEALED ENVELOPE & LETTER -------------------- */
  const envelopeStage = document.getElementById("envelopeStage");
  const goldEnvelope = document.getElementById("goldEnvelope");
  const stationeryWrap = document.getElementById("stationeryWrap");
  const typedLetter = document.getElementById("typedLetter");
  const letterScroll = document.getElementById("letterScroll");
  const letterFooter = document.getElementById("letterFooter");
  const skipTypeBtn = document.getElementById("skipTypeBtn");
  const letterContinueBtn = document.getElementById("letterContinueBtn");

  let envelopeOpened = false;
  let typeTimer = null;
  let blockIndex = 0;
  let charIndex = 0;
  let activeBlockEl = null;
  let activeTextEl = null;
  let activeChars = [];
  let userScrolledLetter = false;

  if (letterScroll) {
    letterScroll.addEventListener("scroll", () => {
      const distanceFromBottom = letterScroll.scrollHeight - letterScroll.scrollTop - letterScroll.clientHeight;
      userScrolledLetter = distanceFromBottom > 48;
    });
  }

  function createCursorEl() {
    const cursor = document.createElement("span");
    cursor.className = "type-cursor";
    cursor.setAttribute("aria-hidden", "true");
    cursor.textContent = "|";
    return cursor;
  }

  const cursorEl = createCursorEl();

  function createLetterBlockElement(block) {
    const el = document.createElement(block.type === "quote" ? "blockquote" : "p");
    el.className = `letter-block letter-${block.type}`;
    if (block.type === "stanza") {
      el.style.whiteSpace = "pre-line";
    }
    const textSpan = document.createElement("span");
    el.appendChild(textSpan);
    return { el, textSpan };
  }

  function scrollLetterToBottomIfNeeded() {
    if (!letterScroll || userScrolledLetter) return;
    letterScroll.scrollTop = letterScroll.scrollHeight;
  }

  function showLetterCompleteUI() {
    cursorEl.remove();
    if (letterFooter) letterFooter.classList.remove("is-hidden");
    if (skipTypeBtn) skipTypeBtn.classList.add("is-hidden");
    if (letterContinueBtn) letterContinueBtn.classList.remove("is-hidden");
  }

  function finishTyping() {
    if (typeTimer) {
      window.clearTimeout(typeTimer);
      typeTimer = null;
    }
    if (typedLetter) {
      typedLetter.innerHTML = "";
      LETTER_BLOCKS.forEach((block) => {
        const { el, textSpan } = createLetterBlockElement(block);
        textSpan.textContent = block.text;
        typedLetter.appendChild(el);
      });
    }
    showLetterCompleteUI();
  }

  function stepTypewriter() {
    if (!typedLetter) return;
    if (blockIndex >= LETTER_BLOCKS.length) {
      showLetterCompleteUI();
      scrollLetterToBottomIfNeeded();
      return;
    }

    if (!activeBlockEl) {
      const block = LETTER_BLOCKS[blockIndex];
      const created = createLetterBlockElement(block);
      activeBlockEl = created.el;
      activeTextEl = created.textSpan;
      activeChars = Array.from(block.text);
      charIndex = 0;
      typedLetter.appendChild(activeBlockEl);
      activeBlockEl.appendChild(cursorEl);
    }

    if (charIndex < activeChars.length) {
      const ch = activeChars[charIndex];
      activeTextEl.textContent += ch;
      charIndex++;
      scrollLetterToBottomIfNeeded();
      const delay = ch === "\n" ? 95 : ch === "." || ch === "!" ? 52 : 14;
      typeTimer = window.setTimeout(stepTypewriter, delay);
    } else {
      activeBlockEl = null;
      activeTextEl = null;
      activeChars = [];
      blockIndex++;
      typeTimer = window.setTimeout(stepTypewriter, 150);
    }
  }

  let jarOpenTimers = [];

  function clearJarOpenTimers() {
    jarOpenTimers.forEach((id) => window.clearTimeout(id));
    jarOpenTimers = [];
  }

  if (goldEnvelope) {
    goldEnvelope.addEventListener("click", () => {
      if (envelopeOpened) return;
      envelopeOpened = true;
      clearJarOpenTimers();
      goldEnvelope.classList.add("is-opening");
      playPopSound(540);

      const rect = goldEnvelope.getBoundingClientRect();
      const mouthX = rect.left + rect.width / 2;
      const mouthY = rect.top + 52;
      burst(55, mouthX, mouthY);

      jarOpenTimers.push(
        window.setTimeout(() => {
          playChime();
          burst(65, mouthX, mouthY - 36);
          rainPetals(10);
        }, 340)
      );

      jarOpenTimers.push(
        window.setTimeout(() => {
          if (envelopeStage) envelopeStage.classList.add("is-leaving");
        }, 1040)
      );

      jarOpenTimers.push(
        window.setTimeout(() => {
          if (envelopeStage) {
            envelopeStage.classList.add("is-hidden");
            envelopeStage.classList.remove("is-leaving");
          }
          if (stationeryWrap) stationeryWrap.classList.remove("is-hidden");
          blockIndex = 0;
          charIndex = 0;
          activeBlockEl = null;
          activeTextEl = null;
          activeChars = [];
          userScrolledLetter = false;
          if (typedLetter) typedLetter.innerHTML = "";
          if (letterFooter) letterFooter.classList.add("is-hidden");
          stepTypewriter();
        }, 1320)
      );
    });
  }

  if (skipTypeBtn) skipTypeBtn.addEventListener("click", finishTyping);
  if (letterContinueBtn) letterContinueBtn.addEventListener("click", () => goToStep("finale"));

  /* -------------------- STEP 8: 5-TAP MYSTERY GIFT BOX & FINALE -------------------- */
  const giftPhase = document.getElementById("giftPhase");
  const giftBoxBtn = document.getElementById("giftBoxBtn");
  const giftGlowAura = document.getElementById("giftGlowAura");
  const giftTapBadge = document.getElementById("giftTapBadge");
  const giftTapPill = document.getElementById("giftTapPill");
  const giftGems = Array.from(document.querySelectorAll("#giftGems .gift-gem"));
  const giftPrompt = document.getElementById("giftPrompt");
  const finaleCelebration = document.getElementById("finaleCelebration");
  const finaleShowcaseBtn = document.getElementById("finaleShowcaseBtn");
  const replayBtn = document.getElementById("replayBtn");
  const openVideoWishBtn = document.getElementById("openVideoWishBtn");
  const videoWishModal = document.getElementById("videoWishModal");
  const closeVideoModal = document.getElementById("closeVideoModal");

  const GIFT_TARGET = 5;
  let giftTaps = 0;
  let giftUnwrapTimer = null;
  let finaleWaveTimer = null;

  function syncGiftUI() {
    if (giftTapBadge) giftTapBadge.textContent = `${giftTaps} / ${GIFT_TARGET}`;
    if (giftGlowAura) giftGlowAura.style.setProperty("--glow", String(0.2 + (giftTaps / GIFT_TARGET) * 0.8));
    if (giftBoxBtn) giftBoxBtn.dataset.taps = String(giftTaps);
    giftGems.forEach((gem, idx) => gem.classList.toggle("is-lit", idx < giftTaps));
    if (giftTapPill) {
      giftTapPill.textContent = giftTaps === 0 ? "Tap the gift 🎁" : giftTaps < GIFT_TARGET ? `Keep tapping (${GIFT_TARGET - giftTaps} left) ✨` : "Unwrapping! 🎉";
    }
  }

  if (giftBoxBtn) {
    giftBoxBtn.addEventListener("click", () => {
      if (giftTaps >= GIFT_TARGET) return;
      giftTaps++;
      syncGiftUI();

      giftBoxBtn.classList.remove("is-tapped");
      void giftBoxBtn.offsetWidth;
      giftBoxBtn.classList.add("is-tapped");

      playPopSound(440 + giftTaps * 65);
      const rect = giftBoxBtn.getBoundingClientRect();
      burst(35 + giftTaps * 18, rect.left + rect.width / 2, rect.top + rect.height / 2);

      if (giftTaps < GIFT_TARGET) {
        if (giftPrompt) {
          const left = GIFT_TARGET - giftTaps;
          giftPrompt.textContent = left === 1 ? "Bas ek aakhri tap! Gift khulne wala hai 🎉" : `${left} taps aur — andar roshni chamak rahi hai ✨`;
        }
      } else {
        giftBoxBtn.classList.add("is-unwrapped");
        if (giftPrompt) giftPrompt.textContent = "Surprise khul raha hai... 🎉✨";
        giftUnwrapTimer = window.setTimeout(() => {
          playChime();
          if (giftPhase) giftPhase.classList.add("is-hidden");
          if (finaleCelebration) finaleCelebration.classList.remove("is-hidden");
          document.body.dataset.journeyComplete = "1";
          rainConfetti(75);
          rainPetals(26);
          burst(130, window.innerWidth / 2, window.innerHeight * 0.38);
          finaleWaveTimer = window.setTimeout(() => {
            rainConfetti(45);
            rainPetals(16);
          }, 750);
        }, 620);
      }
    });
  }

  if (finaleShowcaseBtn) {
    finaleShowcaseBtn.addEventListener("click", () => {
      finaleShowcaseBtn.classList.remove("is-celebrating");
      void finaleShowcaseBtn.offsetWidth;
      finaleShowcaseBtn.classList.add("is-celebrating");
      playChime();
      const rect = finaleShowcaseBtn.getBoundingClientRect();
      burst(95, rect.left + rect.width / 2, rect.top + rect.height * 0.35);
      rainConfetti(40);
      rainPetals(16);
    });
  }

  function resetExperience() {
    // Reset greeting
    noClicks = 0;
    if (noBtn) {
      noBtn.textContent = "No 🙈";
      noBtn.style.left = "auto";
      noBtn.style.right = "26px";
      noBtn.style.top = "34px";
    }

    // Reset lanterns
    litCount = 0;
    lanternSlots.forEach((slot) => slot.classList.remove("is-lit"));
    if (lanternSub) lanternSub.textContent = "Har lantern par tap karke usay roshan karo ✨";
    if (lanternDone) lanternDone.classList.add("is-hidden");

    // Reset candle
    candleBlown = false;
    stopMicListening();
    document.body.classList.remove("wish-mode");
    if (candleStage) candleStage.classList.remove("is-blown");
    if (candleControls) candleControls.classList.remove("is-hidden");
    if (wishReveal) wishReveal.classList.add("is-hidden");
    if (candleNextWrap) candleNextWrap.classList.add("is-hidden");

    // Reset Love Jar
    jarCapOpened = false;
    bloomedNotes = 0;
    loveChips.forEach((chip) => chip.classList.remove("is-bloomed"));
    jarScrollItems.forEach((item) => item.classList.remove("is-pulled"));
    if (jarLaunchChitti) jarLaunchChitti.classList.remove("is-launching");
    if (bouquetTapBtn) bouquetTapBtn.classList.remove("all-bloomed", "cap-open", "is-blooming");
    if (bouquetTapTag) bouquetTapTag.textContent = "Tap to open cap ✨";
    if (bouquetPrompt) bouquetPrompt.textContent = "Pehle tap se jar ka cap kholo — phir pyaari chittiyan niklengi 💌";
    if (bouquetContinueBtn) bouquetContinueBtn.classList.add("is-hidden");

    // Reset Memory Vault
    activeMemIdx = 0;
    unlockedMemories = new Set();
    if (memoriesPrompt) memoriesPrompt.textContent = "Har card par tap karke sab 6 yaadein unlock karo ✨";
    if (journeyCard) journeyCard.classList.add("is-hidden");
    if (momentsContinueBtn) momentsContinueBtn.classList.add("is-hidden");
    renderMemoryCard();

    // Reset letter jar & stationery
    envelopeOpened = false;
    clearJarOpenTimers();
    if (typeTimer) window.clearTimeout(typeTimer);
    typeTimer = null;
    blockIndex = 0;
    charIndex = 0;
    activeBlockEl = null;
    activeTextEl = null;
    activeChars = [];
    userScrolledLetter = false;
    cursorEl.remove();
    if (goldEnvelope) goldEnvelope.classList.remove("is-opening");
    if (envelopeStage) {
      envelopeStage.classList.remove("is-hidden");
      envelopeStage.classList.remove("is-leaving");
    }
    if (stationeryWrap) stationeryWrap.classList.add("is-hidden");
    if (typedLetter) typedLetter.innerHTML = "";
    if (letterFooter) letterFooter.classList.add("is-hidden");
    if (skipTypeBtn) skipTypeBtn.classList.remove("is-hidden");
    if (letterContinueBtn) letterContinueBtn.classList.add("is-hidden");

    // Reset gift box & finale
    giftTaps = 0;
    if (giftUnwrapTimer) {
      window.clearTimeout(giftUnwrapTimer);
      giftUnwrapTimer = null;
    }
    if (finaleWaveTimer) {
      window.clearTimeout(finaleWaveTimer);
      finaleWaveTimer = null;
    }
    if (giftBoxBtn) {
      giftBoxBtn.classList.remove("is-unwrapped", "is-tapped");
    }
    if (finaleShowcaseBtn) {
      finaleShowcaseBtn.classList.remove("is-celebrating");
    }
    syncGiftUI();
    if (giftPrompt) giftPrompt.textContent = "Tap the mystery box 5 times to unwrap your surprise ✨";
    if (giftPhase) giftPhase.classList.remove("is-hidden");
    if (finaleCelebration) finaleCelebration.classList.add("is-hidden");
    delete document.body.dataset.journeyComplete;

    goToStep("greeting");
  }

  if (replayBtn) replayBtn.addEventListener("click", resetExperience);

  if (openVideoWishBtn && videoWishModal) {
    openVideoWishBtn.addEventListener("click", () => videoWishModal.classList.remove("is-hidden"));
  }
  if (closeVideoModal && videoWishModal) {
    closeVideoModal.addEventListener("click", () => videoWishModal.classList.add("is-hidden"));
    videoWishModal.addEventListener("click", (e) => {
      if (e.target === videoWishModal) videoWishModal.classList.add("is-hidden");
    });
  }
})();
