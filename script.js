(() => {
  const $ = (id) => document.getElementById(id);
  const today = new Date().toISOString().slice(0,10);
  const saved = JSON.parse(localStorage.getItem('buggybrain-progress') || '{}');
  const state = {
    xp: Number(saved.xp || 0), games: Number(saved.games || 0),
    streak: Number(saved.streak || 1), bestStreak: Number(saved.bestStreak || saved.streak || 1),
    lastDay: saved.lastDay || '', dailyCount: saved.dailyDate === today ? Number(saved.dailyCount || 0) : 0,
    dailyBonus: saved.dailyDate === today ? Boolean(saved.dailyBonus) : false
  };
  const save = () => localStorage.setItem('buggybrain-progress', JSON.stringify({...state, dailyDate:today}));
  const update = () => {
    $('headerXp').textContent = state.xp; $('totalXp').textContent = state.xp;
    $('gamesPlayed').textContent = state.games; $('level').textContent = Math.floor(state.xp/100)+1;
    $('streak').textContent = state.streak; $('bestStreak').textContent = state.bestStreak;
    $('questProgress').style.width = Math.min(100,state.dailyCount/3*100)+'%';
    $('questLabel').textContent = `${Math.min(3,state.dailyCount)} of 3 rounds completed${state.dailyBonus?' — bonus collected!':''}`;
  };
  const completeRound = (points) => {
    state.games++; state.xp += points;
    if (state.lastDay !== today) {
      const yesterday = new Date(Date.now()-86400000).toISOString().slice(0,10);
      state.streak = state.lastDay === yesterday ? state.streak+1 : 1;
      state.bestStreak = Math.max(state.bestStreak,state.streak); state.lastDay=today;
    }
    state.dailyCount++;
    if (state.dailyCount >= 3 && !state.dailyBonus) { state.xp += 30; state.dailyBonus=true; toast('Daily quest complete! +30 bonus XP 🎁'); }
    save(); update();
  };
  const toast = (msg) => { const t=$('toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(toast.timer); toast.timer=setTimeout(()=>t.classList.remove('show'),2400); };
  $('todayDate').textContent = new Date().toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'});
  $('year').textContent = new Date().getFullYear(); update();
  $('menuBtn').addEventListener('click',()=>$('mainNav')?.classList.toggle('show'));
  document.querySelector('.menu-btn').addEventListener('click',()=>document.querySelector('.main-nav').classList.toggle('show'));
  $('gameFilter').addEventListener('change',e=>document.querySelectorAll('.game-card').forEach(c=>c.hidden=e.target.value!=='all'&&c.dataset.category!==e.target.value));
  const modal=$('gameModal'), area=$('gameArea');
  let cleanup = () => {};
  const openModal=(title,html)=>{cleanup();$('modalTitle').textContent=title;area.innerHTML=html;modal.classList.add('open');modal.setAttribute('aria-hidden','false');};
  const closeModal=()=>{cleanup();modal.classList.remove('open');modal.setAttribute('aria-hidden','true');};
  $('closeModal').addEventListener('click',closeModal);
  modal.addEventListener('click',e=>{if(e.target===modal)closeModal();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});
  document.querySelectorAll('[data-game]').forEach(b=>b.addEventListener('click',()=>launch(b.dataset.game)));

  function launch(which){
    if(which==='memory') memoryGame();
    if(which==='reaction') reactionGame();
    if(which==='numbers') numberGame();
    if(which==='pattern') patternGame();
    if(which==='words') wordGame();
  }
  function memoryGame(){
    const icons=['🍓','🚀','🐸','🎈','🍓','🚀','🐸','🎈'].sort(()=>Math.random()-.5);
    openModal('Memory Match',`<div class="game-content"><p>Find all four matching pairs. Flip two cards at a time.</p><div class="game-result" id="memoryMoves">Moves: 0</div><div class="memory-grid" id="memoryGrid">${icons.map((_,i)=>`<button class="memory-card" data-i="${i}" aria-label="Hidden card">?</button>`).join('')}</div><div class="game-result" id="memoryResult"></div><button class="game-button" id="memoryAgain">Restart</button></div>`);
    let first=null,lock=false,matches=0,moves=0,finished=false;
    const bind=()=>{area.querySelectorAll('.memory-card').forEach(btn=>btn.addEventListener('click',()=>{
      const i=Number(btn.dataset.i);if(lock||btn.classList.contains('revealed')||finished)return;
      btn.textContent=icons[i];btn.classList.add('revealed');
      if(first===null){first=btn;return;} moves++;$('memoryMoves').textContent='Moves: '+moves;
      if(icons[Number(first.dataset.i)]===icons[i]){matches++;first=null;if(matches===4){finished=true;$('memoryResult').textContent=`You matched them all in ${moves} moves! +25 XP`;completeRound(25);}}
      else{lock=true;const old=first;first=null;setTimeout(()=>{old.textContent='?';btn.textContent='?';old.classList.remove('revealed');btn.classList.remove('revealed');lock=false;},650);}
    }));};
    bind();$('memoryAgain').onclick=memoryGame;
  }
  function reactionGame(){
    openModal('Reaction Rush',`<div class="game-content"><p>Press start. Wait for the pad to turn green, then tap it as quickly as possible. Don't tap early!</p><button class="reaction-pad" id="reactionPad">Press start</button><div class="game-result" id="reactionResult"></div></div>`);
    const pad=$('reactionPad');let timer=null,start=0,phase='idle';
    pad.onclick=()=>{
      if(phase==='idle'){phase='waiting';pad.className='reaction-pad waiting';pad.textContent='Wait for green…';timer=setTimeout(()=>{phase='ready';start=performance.now();pad.className='reaction-pad ready';pad.textContent='TAP NOW!';},1200+Math.random()*2600);}
      else if(phase==='waiting'){clearTimeout(timer);phase='idle';pad.className='reaction-pad';pad.textContent='Too soon! Try again';$('reactionResult').textContent='Wait until the pad turns green.';}
      else if(phase==='ready'){const ms=Math.round(performance.now()-start);phase='done';pad.className='reaction-pad';pad.textContent='Try again';const pts=Math.max(5,Math.round(35-ms/20));$('reactionResult').textContent=`${ms} ms reaction time · +${pts} XP`;completeRound(pts);}
      else{phase='idle';pad.className='reaction-pad';pad.textContent='Press start';$('reactionResult').textContent='';}
    };
    cleanup=()=>clearTimeout(timer);
  }
  function numberGame(){
    const questions=[{q:'2, 4, 6, 8, ?',a:10,opts:[9,10,12]},{q:'3, 6, 12, 24, ?',a:48,opts:[36,48,42]},{q:'1, 1, 2, 3, 5, ?',a:8,opts:[7,8,9]},{q:'20, 17, 14, 11, ?',a:8,opts:[7,8,9]},{q:'5, 10, 20, 40, ?',a:80,opts:[60,70,80]}];
    const q=questions[Math.floor(Math.random()*questions.length)];
    openModal('Number Sprint',`<div class="game-content"><p>Find the missing number in this sequence.</p><div class="word-display">${q.q}</div><div class="answer-row">${q.opts.sort(()=>Math.random()-.5).map(n=>`<button class="answer-option" data-answer="${n}">${n}</button>`).join('')}</div><div class="game-result" id="numberResult"></div><button class="game-button" id="numberNext">Next question</button></div>`);
    let answered=false;area.querySelectorAll('[data-answer]').forEach(btn=>btn.onclick=()=>{if(answered)return;answered=true;const ok=Number(btn.dataset.answer)===q.a;$('numberResult').textContent=ok?'Correct! +15 XP 🎉':`Not quite — the answer is ${q.a}.`;if(ok)completeRound(15);area.querySelectorAll('[data-answer]').forEach(x=>x.disabled=true);});$('numberNext').onclick=numberGame;
  }
  function patternGame(){
    const colors=[['#ff7e9f','🩷'],['#7b63e8','💜'],['#54b7ef','💙'],['#48c995','💚']];
    const seq=Array.from({length:4},()=>Math.floor(Math.random()*4));
    openModal('Pattern Peek',`<div class="game-content"><p>Memorize the four-color pattern, then repeat it in the same order.</p><div class="game-result" id="patternStatus">Watch carefully…</div><div class="color-sequence" id="patternDots">${colors.map(c=>`<span class="color-dot" style="background:${c[0]}"></span>`).join('')}</div><div class="answer-row" id="patternChoices">${colors.map((c,i)=>`<button class="color-dot" data-color="${i}" style="background:${c[0]}" aria-label="Choose color ${i+1}"></button>`).join('')}</div><div class="game-result" id="patternResult"></div></div>`);
    const dots=area.querySelectorAll('#patternDots .color-dot');let pos=0,inputs=[];
    area.querySelectorAll('#patternChoices button').forEach(b=>b.disabled=true);
    let i=0;const show=()=>{if(i>=seq.length){$('patternStatus').textContent='Your turn! Repeat the pattern.';area.querySelectorAll('#patternChoices button').forEach(b=>b.disabled=false);return;}dots[seq[i]].style.transform='scale(1.2)';setTimeout(()=>{dots[seq[i]].style.transform='';i++;setTimeout(show,250);},550);};const timer=setTimeout(show,500);cleanup=()=>clearTimeout(timer);
    area.querySelectorAll('#patternChoices button').forEach(b=>b.onclick=()=>{if(pos>=seq.length)return;const val=Number(b.dataset.color);inputs.push(val);if(val!==seq[pos]){$('patternResult').textContent='Not quite! Try another round.';area.querySelectorAll('#patternChoices button').forEach(x=>x.disabled=true);return;}pos++;if(pos===seq.length){$('patternResult').textContent='Perfect pattern! +20 XP 🌈';completeRound(20);area.querySelectorAll('#patternChoices button').forEach(x=>x.disabled=true);}});
  }
  function wordGame(){
    const words=['PLANET','PUZZLE','MEMORY','GARDEN','ORANGE','BRAINY','STREAM'];
    const word=words[Math.floor(Math.random()*words.length)];const scrambled=word.split('').sort(()=>Math.random()-.5).join('');
    openModal('Word Shuffle',`<div class="game-content"><p>Unscramble these letters to find the word.</p><div class="word-display">${scrambled}</div><input class="word-input" id="wordInput" maxlength="10" placeholder="Your answer" autocomplete="off"><div><button class="game-button" id="wordCheck">Check answer</button><button class="game-button" id="wordNew">New word</button></div><div class="game-result" id="wordResult"></div></div>`);
    $('wordCheck').onclick=()=>{const ok=$('wordInput').value.trim().toUpperCase()===word;$('wordResult').textContent=ok?'You got it! +20 XP 🎉':'Not yet — give it another try!';if(ok){completeRound(20);$('wordCheck').disabled=true;}};$('wordNew').onclick=wordGame;
  }
})();