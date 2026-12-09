(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const today = new Date().toLocaleDateString("en-CA");
  const STORAGE_KEY = "buggybrain-progress";
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {}; } catch (_) { saved = {}; }

  const state = {
    xp: Number(saved.xp || 0),
    games: Number(saved.games || 0),
    streak: Number(saved.streak || 1),
    bestStreak: Number(saved.bestStreak || saved.streak || 1),
    lastDay: saved.lastDay || "",
    dailyCount: saved.dailyDate === today ? Number(saved.dailyCount || 0) : 0,
    dailyBonus: saved.dailyDate === today ? Boolean(saved.dailyBonus) : false
  };
  const difficulty = () => $("difficulty")?.value || "medium";
  const difficultyScale = () => ({ easy: 0.8, medium: 1, hard: 1.25 }[difficulty()] || 1);

  // V1.2 journey engine — all progress remains compatible with the V1.1 browser key.
  const JOURNEY_KEY = "buggybrain-journey-v1";
  const daySpan = 86400000;
  const isoDay = (date) => {
    const d = new Date(date);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate()).toISOString().slice(0,10);
  };
  let journeySaved = {};
  try { journeySaved = JSON.parse(localStorage.getItem(JOURNEY_KEY) || "{}") || {}; } catch (_) { journeySaved = {}; }
  const journey = {
    startDate: journeySaved.startDate || today,
    completedDays: Array.isArray(journeySaved.completedDays) ? journeySaved.completedDays.filter(x => /^\d{4}-\d{2}-\d{2}$/.test(x)) : [],
    missionDate: journeySaved.missionDate || today,
    missionRounds: journeySaved.missionDate === today ? Number(journeySaved.missionRounds || 0) : 0,
    missionDone: journeySaved.missionDate === today ? Boolean(journeySaved.missionDone) : false,
    achievements: Array.isArray(journeySaved.achievements) ? journeySaved.achievements : []
  };
  const journeyDayNumber = () => Math.min(80, Math.max(1, Math.floor((Date.parse(today+"T00:00:00Z") - Date.parse(journey.startDate+"T00:00:00Z")) / daySpan) + 1));
  const phaseFor = (day) => day <= 10 ? "Foundation" : day <= 20 ? "Attention" : day <= 30 ? "Memory" : day <= 40 ? "Reasoning" : day <= 50 ? "Speed" : day <= 60 ? "Flexibility" : day <= 70 ? "Integration" : "Mastery";
  const persistJourney = () => {
    try { localStorage.setItem(JOURNEY_KEY, JSON.stringify(journey)); } catch (_) { toast("Journey progress could not be saved on this device."); }
  };
  const missionText = (day) => {
    const missions = [
      ["Warm up your mind","Play two different games and notice which one feels easiest."],
      ["Switch your focus","Play one memory round and one logic round."],
      ["Look for patterns","Complete two rounds and try a different difficulty."]
    ];
    return missions[(day - 1) % missions.length];
  };
  const earnedBadges = () => {
    const count = journey.completedDays.length;
    const earned = [];
    if (state.games >= 1) earned.push("first-play");
    if (state.games >= 10) earned.push("ten-rounds");
    if (count >= 7) earned.push("week-one");
    if (count >= 20) earned.push("twenty-days");
    if (count >= 40) earned.push("halfway");
    if (count >= 80) earned.push("journey-finish");
    if (state.bestStreak >= 7) earned.push("streak-seven");
    return earned;
  };
  const renderJourney = () => {
    const day = journeyDayNumber();
    const [title, description] = missionText(day);
    const completed = journey.completedDays.length;
    $("journeyDay").textContent = "Day " + day;
    $("journeyDayLabel").textContent = "Day " + day + " of 80";
    $("journeyPhase").textContent = phaseFor(day) + " · " + (day <= 70 ? "Days " + (Math.floor((day-1)/10)*10+1) + "–" + (Math.floor((day-1)/10)*10+10) : "Days " + (day <= 70 ? "71–80" : "71–80"));
    $("journeyPercent").textContent = Math.round(completed / 80 * 100) + "%";
    $("journeyProgress").style.width = (completed / 80 * 100) + "%";
    $("journeyNext").textContent = completed + " of 80 days completed · " + Math.max(0,80-completed) + " to go";
    $("missionTitle").textContent = title;
    $("missionDescription").textContent = description;
    $("missionRounds").textContent = Math.min(2,journey.missionRounds) + " / 2 rounds";
    $("missionRoundProgress").style.width = Math.min(100,journey.missionRounds/2*100) + "%";
    $("completeMission").disabled = journey.missionDone || journey.missionRounds < 2;
    $("completeMission").textContent = journey.missionDone ? "Mission completed ✓" : "Complete today’s mission";
    $("dashboardLevel").textContent = Math.floor(state.xp/100)+1;
    $("dashboardXp").textContent = state.xp;
    $("dashboardGames").textContent = state.games;
    $("dashboardStreak").textContent = state.bestStreak;
    $("levelCaption").textContent = (100 - state.xp%100) + " XP to next level";
    $("milestoneDots").innerHTML = Array.from({length:8},(_,i)=>'<span class="milestone-dot '+(completed >= (i+1)*10 ? "done" : "")+'" title="Milestone '+((i+1)*10)+' days"></span>').join("");
    const badges = [
      ["first-play","🎮","First round","Play your first game."],
      ["ten-rounds","⚡","In the groove","Complete 10 rounds."],
      ["week-one","🌱","Week one","Complete 7 journey days."],
      ["twenty-days","🧭","Finding rhythm","Complete 20 journey days."],
      ["halfway","🏔️","Halfway there","Complete 40 journey days."],
      ["journey-finish","🏆","80-day finisher","Complete 80 journey days."],
      ["streak-seven","🔥","Seven-day streak","Build a 7-day best streak."]
    ];
    const earned = earnedBadges();
    $("achievementGrid").innerHTML = badges.map(([id,emoji,name,desc])=>'<article class="achievement-card '+(earned.includes(id)?"":"locked")+'"><span class="medal">'+emoji+'</span><strong>'+name+'</strong><small>'+desc+'</small></article>').join("");
  };
  const trackMissionRound = () => {
    if (journey.missionDate !== today) { journey.missionDate = today; journey.missionRounds = 0; journey.missionDone = false; }
    journey.missionRounds = Math.min(2,journey.missionRounds+1);
    persistJourney(); renderJourney();
  };
  $("completeMission").addEventListener("click", () => {
    if (journey.missionDone || journey.missionRounds < 2) return;
    journey.missionDone = true;
    if (!journey.completedDays.includes(today)) journey.completedDays.push(today);
    state.xp += 25;
    save(); persistJourney(); update(); renderJourney();
    toast("Mission complete · +25 XP ✨");
  });
  renderJourney();

  const save = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, dailyDate: today })); }
    catch (_) { toast("Progress could not be saved in this browser."); }
  };
  const update = () => {
    $("headerXp").textContent = state.xp;
    $("totalXp").textContent = state.xp;
    $("gamesPlayed").textContent = state.games;
    $("level").textContent = Math.floor(state.xp / 100) + 1;
    $("streak").textContent = state.streak;
    $("bestStreak").textContent = state.bestStreak;
    if ($("dashboardXp")) { $("dashboardXp").textContent = state.xp; $("dashboardGames").textContent = state.games; $("dashboardLevel").textContent = Math.floor(state.xp/100)+1; }
    $("questProgress").style.width = Math.min(100, state.dailyCount / 3 * 100) + "%";
    $("questLabel").textContent = `${Math.min(3, state.dailyCount)} of 3 rounds completed${state.dailyBonus ? " — bonus collected!" : ""}`;
  };
  const toast = (msg) => {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove("show"), 2400);
  };
  const completeRound = (points) => {
    state.games++;
    state.xp += Math.max(1, Math.round(points * difficultyScale()));
    if (state.lastDay !== today) {
      const yesterday = new Date(Date.now() - 86400000).toLocaleDateString("en-CA");
      state.streak = state.lastDay === yesterday ? state.streak + 1 : 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      state.lastDay = today;
    }
    state.dailyCount++;
    if (state.dailyCount >= 3 && !state.dailyBonus) {
      state.xp += 30;
      state.dailyBonus = true;
      toast("Daily quest complete! +30 bonus XP ߎ");
    }
    save();
    update();
    trackMissionRound();
  };

  $("todayDate").textContent = new Date().toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
  $("year").textContent = new Date().getFullYear();
  update();

  const menu = $("mainNav");
  $("menuBtn").addEventListener("click", () => {
    const open = menu.classList.toggle("show");
    $("menuBtn").setAttribute("aria-expanded", String(open));
  });
  menu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    menu.classList.remove("show");
    $("menuBtn").setAttribute("aria-expanded", "false");
  }));

  $("gameFilter").addEventListener("change", e => {
    document.querySelectorAll(".game-card").forEach(card => {
      card.hidden = e.target.value !== "all" && card.dataset.category !== e.target.value;
    });
  });

  const modal = $("gameModal");
  const area = $("gameArea");
  let cleanup = () => {};
  const openModal = (title, html) => {
    cleanup();
    cleanup = () => {};
    $("modalTitle").textContent = title;
    area.innerHTML = html;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    $("closeModal").focus();
  };
  const closeModal = () => {
    cleanup();
    cleanup = () => {};
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };
  $("closeModal").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
  document.querySelectorAll("[data-game]").forEach(button => button.addEventListener("click", () => launch(button.dataset.game)));

  function launch(which) {
    const games = {
      memory: memoryGame, reaction: reactionGame, numbers: numberGame,
      pattern: patternGame, words: wordGame, math: quickMathGame
    };
    if (games[which]) games[which]();
  }

  function memoryGame() {
    const pairs = difficulty() === "easy" ? 3 : difficulty() === "hard" ? 6 : 4;
    const deck = ["🧩","🌟","🚀","🎯","🍀","🎨"].slice(0, pairs);
    const icons = [...deck, ...deck].sort(() => Math.random() - 0.5);
    openModal("Memory Match", `<div class="game-content"><p>Find all ${pairs} matching pairs. Flip two cards at a time.</p><div class="game-result" id="memoryMoves">Moves: 0</div><div class="memory-grid" id="memoryGrid">${icons.map((_, i) => `<button class="memory-card" data-i="${i}" aria-label="Hidden card">?</button>`).join("")}</div><div class="game-result" id="memoryResult"></div><button class="game-button" id="memoryAgain">Restart</button></div>`);
    let first = null, lock = false, matches = 0, moves = 0, finished = false;
    area.querySelectorAll(".memory-card").forEach(btn => btn.addEventListener("click", () => {
      const i = Number(btn.dataset.i);
      if (lock || btn.classList.contains("revealed") || finished) return;
      btn.textContent = icons[i];
      btn.classList.add("revealed");
      if (first === null) { first = btn; return; }
      moves++;
      $("memoryMoves").textContent = "Moves: " + moves;
      if (icons[Number(first.dataset.i)] === icons[i]) {
        matches++;
        first = null;
        if (matches === pairs) {
          finished = true;
          $("memoryResult").textContent = `All ${pairs} pairs found in ${moves} moves!`;
          completeRound(20 + pairs * 2);
        }
      } else {
        lock = true;
        const old = first;
        first = null;
        const timer = setTimeout(() => {
          old.textContent = "?"; btn.textContent = "?";
          old.classList.remove("revealed"); btn.classList.remove("revealed");
          lock = false;
        }, 650);
        cleanup = () => clearTimeout(timer);
      }
    }));
    $("memoryAgain").onclick = memoryGame;
  }

  function reactionGame() {
    openModal("Reaction Rush", `<div class="game-content"><p>Press start. Wait for the pad to turn green, then tap as quickly as possible. Don't tap early!</p><button class="reaction-pad" id="reactionPad">Press start</button><div class="game-result" id="reactionResult"></div></div>`);
    const pad = $("reactionPad");
    let timer = null, start = 0, phase = "idle";
    pad.onclick = () => {
      if (phase === "idle") {
        phase = "waiting"; pad.className = "reaction-pad waiting"; pad.textContent = "Wait for green…";
        timer = setTimeout(() => {
          phase = "ready"; start = performance.now();
          pad.className = "reaction-pad ready"; pad.textContent = "TAP NOW!";
        }, 1200 + Math.random() * 2600);
      } else if (phase === "waiting") {
        clearTimeout(timer); phase = "idle"; pad.className = "reaction-pad";
        pad.textContent = "Too soon! Try again";
        $("reactionResult").textContent = "Wait until the pad turns green.";
      } else if (phase === "ready") {
        const ms = Math.round(performance.now() - start);
        phase = "done"; pad.className = "reaction-pad"; pad.textContent = "Try again";
        const points = Math.max(5, Math.round(40 - ms / 20));
        $("reactionResult").textContent = `${ms} ms reaction time · earned XP`;
        completeRound(points);
      } else {
        phase = "idle"; pad.className = "reaction-pad"; pad.textContent = "Press start";
        $("reactionResult").textContent = "";
      }
    };
    cleanup = () => clearTimeout(timer);
  }

  function numberGame() {
    const sets = {
      easy: [{q:"2, 4, 6, 8, ?",a:10,opts:[9,10,12]},{q:"5, 10, 15, 20, ?",a:25,opts:[22,25,30]},{q:"10, 9, 8, 7, ?",a:6,opts:[5,6,8]}],
      medium: [{q:"3, 6, 12, 24, ?",a:48,opts:[36,48,42]},{q:"1, 1, 2, 3, 5, ?",a:8,opts:[7,8,9]},{q:"20, 17, 14, 11, ?",a:8,opts:[7,8,9]},{q:"5, 10, 20, 40, ?",a:80,opts:[60,70,80]}],
      hard: [{q:"2, 6, 12, 20, 30, ?",a:42,opts:[40,42,44]},{q:"1, 4, 9, 16, ?",a:25,opts:[20,25,36]},{q:"2, 3, 5, 9, 17, ?",a:33,opts:[31,33,35]}]
    };
    const list = sets[difficulty()] || sets.medium;
    const q = list[Math.floor(Math.random() * list.length)];
    openModal("Number Sprint", `<div class="game-content"><p>Find the missing number in this sequence.</p><div class="word-display">${q.q}</div><div class="answer-row">${[...q.opts].sort(() => Math.random() - .5).map(n => `<button class="answer-option" data-answer="${n}">${n}</button>`).join("")}</div><div class="game-result" id="numberResult"></div><button class="game-button" id="numberNext">Next question</button></div>`);
    let answered = false;
    area.querySelectorAll("[data-answer]").forEach(btn => btn.onclick = () => {
      if (answered) return;
      answered = true;
      const correct = Number(btn.dataset.answer) === q.a;
      $("numberResult").textContent = correct ? "Correct! ߎ" : `Not quite — the answer is ${q.a}.`;
      if (correct) completeRound(15);
      area.querySelectorAll("[data-answer]").forEach(x => x.disabled = true);
    });
    $("numberNext").onclick = numberGame;
  }

  function patternGame() {
    const colors = ["#ff7e9f", "#7b63e8", "#54b7ef", "#48c995"];
    const length = difficulty() === "easy" ? 3 : difficulty() === "hard" ? 6 : 4;
    const seq = Array.from({ length }, () => Math.floor(Math.random() * colors.length));
    openModal("Pattern Peek", `<div class="game-content"><p>Memorize the ${length}-color pattern, then repeat it in order.</p><div class="game-result" id="patternStatus">Watch carefully…</div><div class="color-sequence" id="patternDots">${colors.map(c => `<span class="color-dot" style="background:${c}"></span>`).join("")}</div><div class="answer-row" id="patternChoices">${colors.map((c, i) => `<button class="color-dot" data-color="${i}" style="background:${c}" aria-label="Choose color ${i+1}"></button>`).join("")}</div><div class="game-result" id="patternResult"></div></div>`);
    const dots = area.querySelectorAll("#patternDots .color-dot");
    let pos = 0, i = 0, timer1, timer2;
    area.querySelectorAll("#patternChoices button").forEach(b => b.disabled = true);
    const show = () => {
      if (i >= seq.length) {
        $("patternStatus").textContent = "Your turn! Repeat the pattern.";
        area.querySelectorAll("#patternChoices button").forEach(b => b.disabled = false);
        return;
      }
      dots[seq[i]].style.transform = "scale(1.2)";
      timer1 = setTimeout(() => {
        dots[seq[i]].style.transform = "";
        i++;
        timer2 = setTimeout(show, 250);
      }, 550);
    };
    timer1 = setTimeout(show, 500);
    cleanup = () => { clearTimeout(timer1); clearTimeout(timer2); };
    area.querySelectorAll("#patternChoices button").forEach(b => b.onclick = () => {
      if (pos >= seq.length) return;
      const value = Number(b.dataset.color);
      if (value !== seq[pos]) {
        $("patternResult").textContent = "Not quite! Start a fresh round to try again.";
        area.querySelectorAll("#patternChoices button").forEach(x => x.disabled = true);
        return;
      }
      pos++;
      if (pos === seq.length) {
        $("patternResult").textContent = "Perfect pattern! ߌ";
        completeRound(15 + length * 2);
        area.querySelectorAll("#patternChoices button").forEach(x => x.disabled = true);
      }
    });
  }

  function wordGame() {
    const words = difficulty() === "easy"
      ? ["APPLE","PLANT","CHAIR","WATER","SMILE","BRAIN"]
      : difficulty() === "hard"
        ? ["JOURNEY","PUZZLES","LIBRARY","RAINBOWS","CAPTURE","PLANETS"]
        : ["PLANET","PUZZLE","MEMORY","GARDEN","ORANGE","BRAINY","STREAM"];
    const word = words[Math.floor(Math.random() * words.length)];
    let scrambled = word.split("").sort(() => Math.random() - .5).join("");
    if (scrambled === word) scrambled = word.slice(1) + word[0];
    openModal("Word Shuffle", `<div class="game-content"><p>Unscramble these letters to find the word.</p><div class="word-display">${scrambled}</div><input class="word-input" id="wordInput" maxlength="12" placeholder="Your answer" autocomplete="off"><div><button class="game-button" id="wordCheck">Check answer</button><button class="game-button" id="wordNew">New word</button></div><div class="game-result" id="wordResult"></div></div>`);
    $("wordCheck").onclick = () => {
      const correct = $("wordInput").value.trim().toUpperCase() === word;
      $("wordResult").textContent = correct ? "You got it! ߎ" : "Not yet — give it another try!";
      if (correct) { completeRound(20); $("wordCheck").disabled = true; }
    };
    $("wordNew").onclick = wordGame;
  }

  function quickMathGame() {
    let score = 0, questionNo = 0, answer = 0, finished = false;
    const total = difficulty() === "easy" ? 5 : difficulty() === "hard" ? 10 : 7;
    const makeQuestion = () => {
      const max = difficulty() === "easy" ? 10 : difficulty() === "hard" ? 30 : 20;
      const a = 1 + Math.floor(Math.random() * max);
      const b = 1 + Math.floor(Math.random() * max);
      const op = difficulty() === "easy" ? (Math.random() < .5 ? "+" : "-") : ["+", "-", "×"][Math.floor(Math.random() * 3)];
      if (op === "+") answer = a + b;
      else if (op === "-") { answer = a - b; }
      else answer = a * b;
      return `${a} ${op} ${b} = ?`;
    };
    openModal("Quick Math", `<div class="game-content"><p>Solve each calculation. Complete the set to earn XP.</p><div class="math-score" id="mathProgress">Question 1 of ${total} · Score: 0</div><div class="math-question" id="mathQuestion"></div><input class="math-input" id="mathAnswer" inputmode="numeric" type="number" placeholder="Your answer"><div><button class="game-button" id="mathSubmit">Submit</button></div><div class="game-result" id="mathResult" aria-live="polite"></div></div>`);
    const next = () => {
      questionNo++;
      $("mathProgress").textContent = `Question ${questionNo} of ${total} · Score: ${score}`;
      $("mathQuestion").textContent = makeQuestion();
      $("mathAnswer").value = "";
      $("mathAnswer").focus();
    };
    const submit = () => {
      if (finished) return;
      const field = $("mathAnswer");
      if (field.value.trim() === "") { $("mathResult").textContent = "Enter an answer first."; return; }
      if (Number(field.value) === answer) { score++; $("mathResult").textContent = "Correct!"; }
      else $("mathResult").textContent = `The correct answer was ${answer}.`;
      if (questionNo >= total) {
        finished = true;
        $("mathProgress").textContent = `Finished · Score: ${score}/${total}`;
        $("mathSubmit").disabled = true;
        $("mathAnswer").disabled = true;
        $("mathResult").textContent += ` You earned ${score * 5} XP.`;
        if (score > 0) completeRound(score * 5);
      } else {
        $("mathSubmit").disabled = true;
        setTimeout(() => { if (!finished) { $("mathSubmit").disabled = false; next(); } }, 650);
      }
    };
    $("mathSubmit").onclick = submit;
    $("mathAnswer").addEventListener("keydown", e => { if (e.key === "Enter") submit(); });
    next();
  }
})();
