/* Masters Fan Zone — Birdie Watch & Meme Green (original experience) */

const FanZone = (() => {
  const HOLES = [
    { num: 1, name: 'Tea Olive', par: 4, yards: 445, x: 80, y: 420 },
    { num: 2, name: 'Pink Dogwood', par: 5, yards: 575, x: 140, y: 380 },
    { num: 3, name: 'Flowering Peach', par: 4, yards: 350, x: 200, y: 340 },
    { num: 4, name: 'Flowering Crab Apple', par: 3, yards: 240, x: 260, y: 300 },
    { num: 5, name: 'Magnolia', par: 4, yards: 495, x: 320, y: 260 },
    { num: 6, name: 'Juniper', par: 3, yards: 180, x: 380, y: 220 },
    { num: 7, name: 'Pampas', par: 4, yards: 450, x: 440, y: 180 },
    { num: 8, name: 'Yellow Jasmine', par: 5, yards: 570, x: 500, y: 140 },
    { num: 9, name: 'Carolina Cherry', par: 4, yards: 460, x: 560, y: 100 },
    { num: 10, name: 'Camellia', par: 4, yards: 495, x: 720, y: 100 },
    { num: 11, name: 'White Dogwood', par: 4, yards: 520, x: 660, y: 160 },
    { num: 12, name: 'Golden Bell', par: 3, yards: 155, x: 600, y: 220 },
    { num: 13, name: 'Azalea', par: 5, yards: 545, x: 540, y: 280 },
    { num: 14, name: 'Chinese Fir', par: 4, yards: 440, x: 480, y: 340 },
    { num: 15, name: 'Firethorn', par: 5, yards: 550, x: 420, y: 400 },
    { num: 16, name: 'Redbud', par: 3, yards: 170, x: 360, y: 440 },
    { num: 17, name: 'Nandina', par: 4, yards: 440, x: 300, y: 460 },
    { num: 18, name: 'Holly', par: 4, yards: 465, x: 200, y: 480 },
  ];

  const PLAYERS = [
    { id: 'tiger', name: 'Tiger Woods', flag: '🇺🇸', score: -8, thru: 14, birdies: 5, team: 'TGR' },
    { id: 'lydia', name: 'Lydia Ko', flag: '🇳🇿', score: -7, thru: 15, birdies: 6, team: 'HPE' },
    { id: 'scottie', name: 'Scottie Scheffler', flag: '🇺🇸', score: -6, thru: 13, birdies: 4, team: 'PING' },
    { id: 'rory', name: 'Rory McIlroy', flag: '🇮🇪', score: -5, thru: 15, birdies: 3, team: 'TaylorMade' },
    { id: 'norman', name: 'Greg Norman', flag: '🇦🇺', score: -4, thru: 12, birdies: 2, team: 'The Shark' },
    { id: 'nelly', name: 'Nelly Korda', flag: '🇺🇸', score: -3, thru: 14, birdies: 4, team: 'Nike' },
    { id: 'hideki', name: 'Hideki Matsuyama', flag: '🇯🇵', score: -2, thru: 13, birdies: 2, team: 'Srixon' },
    { id: 'jon', name: 'Jon Rahm', flag: '🇪🇸', score: -1, thru: 12, birdies: 1, team: 'Callaway' },
  ];

  const MEMES = [
    { id: 'tiger-fist', golfer: 'Tiger Woods', shout: 'EXPECT ANYTHING DIFFERENT?!', quote: 'Tiger fist-pumps so hard Amen Corner feels it in 2006.', emoji: '🐯', trigger: 'birdie' },
    { id: 'tiger-sunday', golfer: 'Tiger Woods', shout: 'I GOT THIS.', quote: 'Sunday red doesn\'t ask permission. Neither does this putt.', emoji: '🔴', trigger: 'eagle' },
    { id: 'lydia-calm', golfer: 'Lydia Ko', shout: 'JUST ANOTHER BIRDIE.', quote: 'Lydia Ko birdies like she\'s ordering coffee — calm, perfect, done.', emoji: '🇳🇿', trigger: 'birdie' },
    { id: 'shark-attack', golfer: 'Greg Norman', shout: 'THE SHARK ATTACKS!', quote: 'Greg Norman circa \'96 energy just ate your par save.', emoji: '🦈', trigger: 'birdie' },
    { id: 'amen-corner', golfer: 'Augusta Lore', shout: 'AMEN CORNER!', quote: 'Where careers go to pray and birdies go to fly.', emoji: '⛪', trigger: 'hole12' },
    { id: 'scottie-calm', golfer: 'Scottie Scheffler', shout: 'ANOTHER WEEK, ANOTHER BIRD.', quote: 'Scottie doesn\'t meme — Scottie IS the meme.', emoji: '😐', trigger: 'birdie' },
    { id: 'rory-heart', golfer: 'Rory McIlroy', shout: 'THIS IS THE ONE!', quote: 'Rory and Augusta: a will-they-won\'t-they spanning decades.', emoji: '💚', trigger: 'birdie' },
    { id: 'bird-storm', golfer: 'Birdie Watch', shout: 'RELEASE THE FLOCK!', quote: 'When the championship gets hot, the sky gets feathers.', emoji: '🐦', trigger: 'storm' },
    { id: 'green-jacket', golfer: 'Augusta Lore', shout: 'JACKET SZN!', quote: 'You don\'t win the Masters. You inherit a legend.', emoji: '🧥', trigger: 'leader' },
    { id: 'hit-rough', golfer: 'Course Hazards', shout: 'HIT THE ROUGH!', quote: 'Ball found the deep stuff. So did your dignity.', emoji: '🌿', trigger: 'rough', theme: 'mishap-rough' },
    { id: 'stuck-bunker', golfer: 'Course Hazards', shout: 'STUCK IN THE BUNKER!', quote: 'Sand in shoes, sand in soul.', emoji: '🏖️', trigger: 'bunker', theme: 'mishap-bunker' },
    { id: 'dunk-pond', golfer: 'Course Hazards', shout: 'TOOK A DUNK IN THE POND!', quote: 'Splash! Ball\'s gone fishing at Amen Corner.', emoji: '💦', trigger: 'pond', theme: 'mishap-pond' },
    { id: 'fumbled-birdie', golfer: 'The Green', shout: 'FUMBLED THE BIRDIE!', quote: 'Lip out. Hearts out. The birdie flew away.', emoji: '😬', trigger: 'fumble', theme: 'mishap-fumble' },
  ];

  const MISHAP_TYPES = ['rough', 'bunker', 'pond', 'fumble'];
  const MISHAP_EFFECTS = {
    rough: { emojis: ['🌿', '🌾', '🍃'], label: 'ROUGH!', shake: false },
    bunker: { emojis: ['🏖️', '⛱️', '🪣'], label: 'BUNKER!', shake: true },
    pond: { emojis: ['💦', '🫧', '💧', '🌊'], label: 'SPLASH!', shake: true },
    fumble: { emojis: ['❌', '😬', '⛳'], label: 'LIP OUT!', shake: false },
  };
  const BIRD_TYPES = ['🐦', '🕊️', '🐤', '🦅', '🐦‍⬛'];
  const BIRD_SOUNDS = ['chirp!', 'tweet!', 'birdie!', 'cheep!'];

  const state = { birdieCount: 0, birdsInFlight: 0, autoPlay: false, autoTimer: null, activeHole: 12, scorecardPlayer: PLAYERS[0], memeTimeout: null, initialized: false };
  const $ = (sel, root = document) => root.querySelector(sel);

  let birdLayer, memeOverlay, memeEmoji, memeShout, memeSource, memeContent;
  let birdieFeed, leaderboardBody, scorecardGrid, holesSvg, activeHolePin;
  let holeNum, holeName, holePar, leaderCard, leaderStats, birdieMeterFill, birdieMeterLabel, totalBirdsEl, footerStatus;

  function init() {
    if (state.initialized) return;
    birdLayer = $('#bird-layer');
    memeOverlay = $('#meme-overlay');
    memeEmoji = $('#meme-emoji');
    memeShout = $('#meme-shout');
    memeSource = $('#meme-source');
    memeContent = $('#meme-content');
    birdieFeed = $('#fz-birdie-feed');
    leaderboardBody = $('#fz-leaderboard-body');
    scorecardGrid = $('#fz-scorecard-grid');
    holesSvg = $('#fz-holes-svg');
    activeHolePin = $('#fz-active-hole-pin');
    holeNum = $('#fz-hole-num');
    holeName = $('#fz-hole-name');
    holePar = $('#fz-hole-par');
    leaderCard = $('#fz-leader-card');
    leaderStats = $('#fz-leader-stats');
    birdieMeterFill = $('#fz-birdie-meter-fill');
    birdieMeterLabel = $('#fz-birdie-meter-label');
    totalBirdsEl = $('#fz-total-birds');
    footerStatus = $('#fz-footer-status');

    renderCourseMap();
    renderLeaderboard();
    renderLeaderCard();
    renderScorecard();
    setActiveHole(12);

    $('#fz-btn-sim-birdie')?.addEventListener('click', simulateBirdie);
    $('#fz-btn-bird-storm')?.addEventListener('click', birdStorm);
    $('#fz-btn-random-meme')?.addEventListener('click', () => showMeme(randomMeme()));
    $('#fz-btn-auto-play')?.addEventListener('click', toggleAutoPlay);
    $('#fz-btn-hit-rough')?.addEventListener('click', () => simulateMishap('rough'));
    $('#fz-btn-stuck-bunker')?.addEventListener('click', () => simulateMishap('bunker'));
    $('#fz-btn-dunk-pond')?.addEventListener('click', () => simulateMishap('pond'));
    $('#fz-btn-fumbled-birdie')?.addEventListener('click', simulateFumble);

    state.initialized = true;
  }

  function renderCourseMap() {
    if (!holesSvg) return;
    holesSvg.innerHTML = '';
    const pathD = HOLES.map((h) => `${h.x},${h.y}`).join(' L ');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M ${pathD}`);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'url(#fairway)');
    path.setAttribute('stroke-width', '28');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    path.setAttribute('opacity', '0.6');
    holesSvg.appendChild(path);

    HOLES.forEach((hole) => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'hole-marker');
      g.setAttribute('data-hole', hole.num);
      g.style.cursor = 'pointer';
      const green = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      green.setAttribute('cx', hole.x);
      green.setAttribute('cy', hole.y);
      green.setAttribute('r', hole.par === 3 ? 14 : hole.par === 5 ? 10 : 12);
      green.setAttribute('fill', 'url(#green)');
      green.setAttribute('stroke', '#c9e4a5');
      green.setAttribute('stroke-width', '1.5');
      const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      label.setAttribute('x', hole.x);
      label.setAttribute('y', hole.y + 4);
      label.setAttribute('text-anchor', 'middle');
      label.setAttribute('fill', '#fff');
      label.setAttribute('font-size', '9');
      label.setAttribute('font-weight', '700');
      label.textContent = hole.num;
      g.appendChild(green);
      g.appendChild(label);
      g.addEventListener('click', () => {
        setActiveHole(hole.num);
        if (hole.num === 12) showMeme(MEMES.find((m) => m.id === 'amen-corner'));
      });
      holesSvg.appendChild(g);
    });
  }

  function setActiveHole(num) {
    state.activeHole = num;
    const hole = HOLES.find((h) => h.num === num);
    if (!hole) return;
    holeNum.textContent = `Hole ${hole.num}`;
    holeName.textContent = hole.name;
    holePar.textContent = `Par ${hole.par} · ${hole.yards} yds`;
    activeHolePin?.setAttribute('cx', hole.x);
    activeHolePin?.setAttribute('cy', hole.y);
    activeHolePin?.setAttribute('opacity', '1');
  }

  function spawnBird(x, y, opts = {}) {
    const bird = document.createElement('div');
    bird.className = 'bird';
    bird.textContent = opts.emoji || BIRD_TYPES[Math.floor(Math.random() * BIRD_TYPES.length)];
    const startX = x ?? Math.random() * window.innerWidth;
    const startY = y ?? Math.random() * (window.innerHeight * 0.6) + 50;
    const duration = opts.duration ?? 2.5 + Math.random() * 2;
    const endX = startX + (Math.random() > 0.5 ? 1 : -1) * (200 + Math.random() * 400);
    const endY = startY + (Math.random() - 0.5) * 200;
    bird.style.left = `${startX}px`;
    bird.style.top = `${startY}px`;
    bird.style.fontSize = `${(0.8 + Math.random() * 1.2) * 1.8}rem`;
    bird.style.setProperty('--bx', `${endX - startX}px`);
    bird.style.setProperty('--by', `${endY - startY}px`);
    bird.style.setProperty('--wobble', `${20 + Math.random() * 30}px`);
    bird.style.setProperty('--dur', `${duration}s`);
    if (opts.fumble) bird.classList.add('bird--fumble');
    if (opts.label) {
      const tag = document.createElement('span');
      tag.className = 'bird__tag';
      tag.textContent = opts.label;
      bird.appendChild(tag);
    }
    bird.addEventListener('click', (e) => {
      e.stopPropagation();
      bird.classList.add('bird--pop');
      setTimeout(() => bird.remove(), 300);
      state.birdsInFlight = Math.max(0, state.birdsInFlight - 1);
      if (totalBirdsEl) totalBirdsEl.textContent = state.birdsInFlight;
    });
    birdLayer.appendChild(bird);
    state.birdsInFlight++;
    if (totalBirdsEl) totalBirdsEl.textContent = state.birdsInFlight;
    setTimeout(() => {
      if (bird.parentNode) {
        bird.remove();
        state.birdsInFlight = Math.max(0, state.birdsInFlight - 1);
        if (totalBirdsEl) totalBirdsEl.textContent = state.birdsInFlight;
      }
    }, duration * 1000 + 100);
  }

  function launchBirdFlock(count, label) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => spawnBird(null, null, { label: i === 0 ? label : undefined }), i * 120);
    }
  }

  function launchMishapEffect(type) {
    const fx = MISHAP_EFFECTS[type];
    if (!fx) return;
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        const p = document.createElement('span');
        p.className = `mishap-particle mishap-particle--${type}`;
        p.textContent = fx.emojis[Math.floor(Math.random() * fx.emojis.length)];
        p.style.left = `${Math.random() * window.innerWidth}px`;
        p.style.top = `${Math.random() * window.innerHeight * 0.7 + 80}px`;
        p.style.setProperty('--mx', `${(Math.random() - 0.5) * 160}px`);
        p.style.setProperty('--my', `${-80 - Math.random() * 120}px`);
        p.style.setProperty('--rot', `${(Math.random() - 0.5) * 360}deg`);
        p.style.setProperty('--dur', `${0.8 + Math.random() * 0.8}s`);
        birdLayer.appendChild(p);
        setTimeout(() => p.remove(), 1800);
      }, i * 70);
    }
    if (fx.shake) {
      document.body.classList.add('screen-shake');
      setTimeout(() => document.body.classList.remove('screen-shake'), 450);
    }
  }

  function randomMeme() { return MEMES[Math.floor(Math.random() * MEMES.length)]; }

  function showMeme(meme) {
    if (!meme || !memeOverlay) return;
    clearTimeout(state.memeTimeout);
    memeEmoji.textContent = meme.emoji;
    memeShout.textContent = meme.shout;
    memeSource.textContent = `— ${meme.golfer}`;
    memeContent.className = 'meme-overlay__content';
    if (meme.theme) memeContent.classList.add(meme.theme);
    memeOverlay.hidden = false;
    memeOverlay.classList.remove('meme-overlay--out');
    void memeOverlay.offsetWidth;
    memeOverlay.classList.add('meme-overlay--in');
    state.memeTimeout = setTimeout(() => {
      memeOverlay.classList.add('meme-overlay--out');
      setTimeout(() => { memeOverlay.hidden = true; memeOverlay.classList.remove('meme-overlay--in', 'meme-overlay--out'); }, 400);
    }, 2400);
  }

  function formatScore(score) {
    if (score === 0) return 'E';
    return score > 0 ? `+${score}` : `${score}`;
  }

  function sortLeaderboard() { PLAYERS.sort((a, b) => a.score - b.score); }

  function renderLeaderboard() {
    if (!leaderboardBody) return;
    sortLeaderboard();
    leaderboardBody.innerHTML = PLAYERS.map((p, i) => `
      <tr class="${i === 0 ? 'lb-table__leader' : ''}" data-player="${p.id}">
        <td>${i + 1}</td>
        <td><span class="lb-table__flag">${p.flag}</span>${p.name}</td>
        <td class="lb-table__score">${formatScore(p.score)}</td>
        <td>${p.thru}</td>
        <td class="lb-table__birdies">${p.birdies} 🐦</td>
      </tr>
    `).join('');
    leaderboardBody.querySelectorAll('tr').forEach((row) => {
      row.addEventListener('click', () => {
        const player = PLAYERS.find((p) => p.id === row.dataset.player);
        if (player) { state.scorecardPlayer = player; $('#fz-scorecard-player').textContent = player.name; renderScorecard(); }
      });
    });
  }

  function renderLeaderCard() {
    if (!leaderCard) return;
    sortLeaderboard();
    const leader = PLAYERS[0];
    leaderCard.innerHTML = `<span class="green-jacket-card__flag">${leader.flag}</span><div><h2>${leader.name}</h2><p class="green-jacket-card__team">${leader.team}</p></div>`;
    leaderStats.innerHTML = `
      <div><span class="stat-label">Score</span><span class="stat-value">${formatScore(leader.score)}</span></div>
      <div><span class="stat-label">Thru</span><span class="stat-value">${leader.thru}</span></div>
      <div><span class="stat-label">Birdies</span><span class="stat-value">${leader.birdies} 🐦</span></div>`;
  }

  function renderScorecard() {
    if (!scorecardGrid) return;
    const player = state.scorecardPlayer;
    scorecardGrid.innerHTML = HOLES.map((hole, i) => {
      if (i >= player.thru) return `<div class="score-cell" data-hole="${hole.num}"><span class="score-cell__num">${hole.num}</span><span class="score-cell__score">-</span></div>`;
      const r = Math.random();
      const s = r < 0.22 ? hole.par - 1 : r < 0.75 ? hole.par : hole.par + 1;
      const diff = s - hole.par;
      const cls = diff < 0 ? 'score-cell--birdie' : diff > 0 ? 'score-cell--bogey' : 'score-cell--par';
      return `<div class="score-cell ${cls}" data-hole="${hole.num}"><span class="score-cell__num">${hole.num}</span><span class="score-cell__score">${s}${diff < 0 ? '🐦' : ''}</span></div>`;
    }).join('');
  }

  function simulateBirdie() {
    const player = PLAYERS[Math.floor(Math.random() * PLAYERS.length)];
    const hole = HOLES[Math.floor(Math.random() * HOLES.length)];
    state.birdieCount++;
    player.birdies++;
    player.score = Math.min(player.score, player.score - 1);
    player.thru = Math.min(18, player.thru + 1);
    launchBirdFlock(3 + Math.floor(Math.random() * 4), 'BIRDIE!');
    renderLeaderboard();
    renderLeaderCard();
    renderScorecard();
    setActiveHole(hole.num);
    if (birdieMeterFill) birdieMeterFill.style.width = `${Math.min(100, (state.birdieCount / 30) * 100)}%`;
    if (birdieMeterLabel) birdieMeterLabel.textContent = `${state.birdieCount} birdie${state.birdieCount !== 1 ? 's' : ''} today`;
    const feedText = `${player.name} birdies hole ${hole.num} (${hole.name}) — ${BIRD_SOUNDS[Math.floor(Math.random() * BIRD_SOUNDS.length)]}`;
    if (footerStatus) footerStatus.textContent = feedText;
    if (window.ClipStudio && birdieFeed) {
      const li = document.createElement('li');
      li.className = 'birdie-feed__item birdie-feed__item--new birdie-feed__item--birdie';
      const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      li.innerHTML = `<span class="birdie-feed__time">${time}</span><span class="birdie-feed__player">${player.flag} ${player.name}</span><span class="birdie-feed__detail">${feedText}</span>`;
      ClipStudio.attachButton(li, pgaClipLine(feedText, player.name));
      birdieFeed.prepend(li);
      while (birdieFeed.children.length > 12) birdieFeed.lastChild.remove();
    }
    sortLeaderboard();
  }

  function birdStorm() {
    showMeme(MEMES.find((m) => m.id === 'bird-storm'));
    launchBirdFlock(20, 'STORM!');
    for (let w = 0; w < 4; w++) setTimeout(() => launchBirdFlock(8), 800 + w * 600);
  }

  function simulateMishap(type) {
    const player = PLAYERS[Math.floor(Math.random() * PLAYERS.length)];
    const hole = type === 'pond' ? HOLES[11] : HOLES[Math.floor(Math.random() * HOLES.length)];
    player.score = Math.max(player.score, player.score + 1);
    player.thru = Math.min(18, player.thru + 1);
    launchMishapEffect(type);
    renderLeaderboard();
    renderLeaderCard();
    setActiveHole(hole.num);
    const meme = MEMES.find((m) => m.trigger === type);
    if (meme) setTimeout(() => showMeme(meme), 300);
    sortLeaderboard();
  }

  function simulateFumble() {
    simulateMishap('fumble');
    for (let i = 0; i < 4; i++) {
      setTimeout(() => spawnBird(window.innerWidth / 2, window.innerHeight * 0.45, { fumble: true, label: i === 0 ? 'FUMBLED!' : undefined }), i * 100);
    }
  }

  function toggleAutoPlay() {
    state.autoPlay = !state.autoPlay;
    const btn = $('#fz-btn-auto-play');
    if (state.autoPlay) {
      btn.innerHTML = '<span>⏸</span> Pause Feed';
      btn.classList.add('btn--active');
      state.autoTimer = setInterval(() => {
        const roll = Math.random();
        if (roll > 0.55) simulateBirdie();
        else if (roll > 0.38) simulateFumble();
        else simulateMishap(['rough', 'bunker', 'pond'][Math.floor(Math.random() * 3)]);
      }, 2800);
    } else {
      btn.innerHTML = '<span>▶</span> Auto Birdie Feed';
      btn.classList.remove('btn--active');
      clearInterval(state.autoTimer);
    }
  }

  return { init };
})();