/* PGA Tour Tracker — Main Application */

const Tracker = (() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const state = {
    view: 'dashboard',
    currentTournament: null,
    selectedTournament: null,
    selectedPlayer: null,
    searchQuery: '',
    scheduleFilter: 'all',
    refreshTimer: null,
    loading: false,
  };

  const VIEWS = ['dashboard', 'leaderboard', 'schedule', 'standings', 'players', 'fanzone'];

  function init() {
    bindNav();
    bindGlobalEvents();
    renderDashboard();
    loadLiveData();
    state.refreshTimer = setInterval(loadLiveData, 120000);
  }

  function bindNav() {
    $$('.nav__btn').forEach((btn) => {
      btn.addEventListener('click', () => setView(btn.dataset.view));
    });
  }

  function bindGlobalEvents() {
    $('#search-input')?.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.toLowerCase();
      if (state.view === 'players') renderPlayers();
      if (state.view === 'leaderboard') renderLeaderboard();
    });

    $$('.schedule-filter').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.scheduleFilter = btn.dataset.filter;
        $$('.schedule-filter').forEach((b) => b.classList.toggle('active', b === btn));
        renderSchedule();
      });
    });

    $$('.standings-tab').forEach((btn) => {
      btn.addEventListener('click', () => setStandingsTab(btn.dataset.tab));
    });

    $('#refresh-btn')?.addEventListener('click', () => loadLiveData(true));
    $('#dash-standings-btn')?.addEventListener('click', () => setView('standings'));
  }

  function setView(view) {
    if (!VIEWS.includes(view)) return;
    state.view = view;
    $$('.nav__btn').forEach((b) => b.classList.toggle('nav__btn--active', b.dataset.view === view));
    $$('.view').forEach((v) => v.classList.toggle('view--active', v.id === `view-${view}`));
    if (view === 'fanzone') FanZone.init();

    const renderers = {
      dashboard: renderDashboard,
      leaderboard: renderLeaderboard,
      schedule: renderSchedule,
      standings: renderStandings,
      players: renderPlayers,
    };
    renderers[view]?.();
  }

  async function loadLiveData(force = false) {
    if (state.loading && !force) return;
    state.loading = true;
    updateSyncStatus('syncing');
    try {
      const tournament = await PGAApi.getCurrentTournament();
      state.currentTournament = tournament;
      updateSyncStatus('live', tournament?.name);
      if (['dashboard', 'leaderboard'].includes(state.view)) {
        if (state.view === 'dashboard') renderDashboard();
        if (state.view === 'leaderboard') renderLeaderboard();
      }
    } catch (err) {
      updateSyncStatus('error');
      console.error('Live data fetch failed:', err);
    } finally {
      state.loading = false;
    }
  }

  function updateSyncStatus(status, tournamentName) {
    const el = $('#sync-status');
    if (!el) return;
    const labels = {
      syncing: '⟳ Syncing live data…',
      live: `● Live · ${tournamentName || 'PGA Tour'}`,
      error: '⚠ Offline — showing cached data',
    };
    el.textContent = labels[status] || '';
    el.className = `sync-status sync-status--${status}`;
  }

  function getNextTournament() {
    const today = new Date().toISOString().slice(0, 10);
    return PGA_DATA.tournaments.find((t) => t.status === 'upcoming' && t.startDate >= today)
      ?? PGA_DATA.tournaments.find((t) => t.status === 'upcoming');
  }

  function getRecentTournaments(n = 5) {
    return PGA_DATA.tournaments.filter((t) => t.status === 'completed' && t.winner && t.winner !== 'Canceled').slice(-n).reverse();
  }

  function formatDateRange(start, end) {
    const s = new Date(start + 'T12:00:00');
    const e = new Date(end + 'T12:00:00');
    const opts = { month: 'short', day: 'numeric' };
    return `${s.toLocaleDateString('en-US', opts)} – ${e.toLocaleDateString('en-US', { ...opts, year: s.getFullYear() !== e.getFullYear() ? 'numeric' : undefined })}`;
  }

  function formatScore(score) {
    return PGAApi.formatScore(score);
  }

  function tournamentBadge(t) {
    if (t.isMajor) return '<span class="badge badge--major">Major</span>';
    if (t.isSignature) return '<span class="badge badge--signature">Signature</span>';
    if (t.status === 'cancelled') return '<span class="badge badge--cancelled">Cancelled</span>';
    return '';
  }

  /* ── Dashboard ── */
  function renderDashboard() {
    const t = state.currentTournament;
    const next = getNextTournament();
    const recent = getRecentTournaments(4);
    const topFedex = PGA_DATA.fedexStandings.slice(0, 5);
    const topOwgr = PGA_DATA.owgr.slice(0, 5);

    $('#dash-hero').innerHTML = t ? `
      <div class="hero-card hero-card--live">
        <div class="hero-card__header">
          <span class="hero-card__status">${t.status}</span>
          ${tournamentBadge(PGA_DATA.tournaments.find((x) => x.id === t.id) || {})}
        </div>
        <h2 class="hero-card__title">${t.name}</h2>
        <p class="hero-card__meta">${formatDateRange(t.startDate, t.endDate)}${t.course ? ` · ${t.course}` : ''}</p>
        <div class="hero-card__leader">
          ${t.competitors[0] ? `
            <span class="hero-card__leader-flag">${t.competitors[0].flag}</span>
            <div>
              <strong>${t.competitors[0].name}</strong>
              <span class="hero-card__leader-score">${t.competitors[0].scoreDisplay}</span>
            </div>
          ` : '<span>Leaderboard loading…</span>'}
        </div>
        <button class="btn btn--primary btn--sm dash-lb-btn">Full Leaderboard →</button>
      </div>
    ` : `
      <div class="hero-card">
        <h2 class="hero-card__title">PGA Tour ${PGA_DATA.season}</h2>
        <p class="hero-card__meta">Loading tournament data…</p>
      </div>
    `;

    $('#dash-next').innerHTML = next ? `
      <article class="info-card">
        <span class="info-card__label">Up Next</span>
        <h3>${next.name}</h3>
        <p>${formatDateRange(next.startDate, next.endDate)}</p>
        ${tournamentBadge(next)}
      </article>
    ` : '';

    $('#dash-recent').innerHTML = recent.map((ev) => `
      <article class="result-card" data-id="${ev.id}">
        <div class="result-card__header">
          <span class="result-card__date">${formatDateRange(ev.startDate, ev.endDate)}</span>
          ${tournamentBadge(ev)}
        </div>
        <h4>${ev.name}</h4>
        <p class="result-card__winner">🏆 ${ev.winner} <span>${ev.winnerScore || ''}</span></p>
      </article>
    `).join('');

    $$('.result-card').forEach((card) => {
      card.addEventListener('click', () => selectTournament(card.dataset.id));
    });

    $('#dash-fedex').innerHTML = topFedex.map((p) => `
      <div class="mini-rank">
        <span class="mini-rank__pos">${p.rank}</span>
        <span class="mini-rank__name">${p.name}</span>
        <span class="mini-rank__pts">${p.points.toLocaleString()}</span>
      </div>
    `).join('');

    $('#dash-owgr').innerHTML = topOwgr.map((p) => `
      <div class="mini-rank">
        <span class="mini-rank__pos">${p.rank}</span>
        <span class="mini-rank__flag">${p.flag}</span>
        <span class="mini-rank__name">${p.name}</span>
        <span class="mini-rank__pts">${p.avgPoints}</span>
      </div>
    `).join('');

    $('#dash-leaderboard-preview').innerHTML = renderLeaderboardTable(t?.competitors?.slice(0, 10) ?? [], true);
    $('.dash-lb-btn')?.addEventListener('click', () => setView('leaderboard'));
  }

  /* ── Leaderboard ── */
  function renderLeaderboard() {
    const t = state.selectedTournament
      ? null
      : state.currentTournament;
    const container = $('#leaderboard-content');

    if (state.selectedTournament) {
      renderTournamentDetail(state.selectedTournament);
      return;
    }

    if (!t) {
      container.innerHTML = '<p class="empty-state">Loading leaderboard…</p>';
      return;
    }

    const seed = PGA_DATA.tournaments.find((x) => x.id === t.id) || {};
    const competitors = filterCompetitors(t.competitors);

    container.innerHTML = `
      <div class="lb-header">
        <div>
          <h2>${t.name}</h2>
          <p class="lb-header__meta">${formatDateRange(t.startDate, t.endDate)} · ${t.status}${t.course ? ` · ${t.course}` : ''}</p>
        </div>
        <div class="lb-header__badges">${tournamentBadge(seed)}</div>
      </div>
      <div class="lb-toolbar">
        <input type="search" class="search-inline" placeholder="Search players…" id="lb-search"
          value="${state.searchQuery}" oninput="Tracker.filterLeaderboard(this.value)">
        <span class="lb-toolbar__count">${competitors.length} players</span>
      </div>
      <div class="table-wrap">${renderLeaderboardTable(competitors)}</div>
      <div id="scorecard-panel" class="scorecard-panel" hidden>
        <div class="scorecard-panel__header">
          <h3 id="sc-player-name"></h3>
          <button class="btn btn--ghost btn--sm" id="sc-close-btn">✕ Close</button>
        </div>
        <div id="sc-rounds" class="sc-rounds"></div>
        <div id="sc-holes" class="sc-holes"></div>
      </div>
    `;

    bindLeaderboardClicks(competitors);
    $('#sc-close-btn')?.addEventListener('click', closeScorecard);
  }

  function filterCompetitors(competitors) {
    if (!state.searchQuery) return competitors;
    return competitors.filter((c) => c.name.toLowerCase().includes(state.searchQuery));
  }

  function filterLeaderboard(query) {
    state.searchQuery = query.toLowerCase();
    renderLeaderboard();
  }

  function renderLeaderboardTable(competitors, preview = false) {
    if (!competitors.length) return '<p class="empty-state">No players found.</p>';
    const showRounds = !preview && competitors[0]?.rounds?.length > 0;

    return `
      <table class="lb-table lb-table--full">
        <thead>
          <tr>
            <th>Pos</th>
            <th>Player</th>
            <th>Score</th>
            ${showRounds ? '<th>R1</th><th>R2</th><th>R3</th><th>R4</th>' : ''}
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${competitors.map((c, i) => `
            <tr class="${i === 0 ? 'lb-table__leader' : ''}" data-player-id="${c.id}" ${preview ? '' : 'style="cursor:pointer"'}>
              <td>${c.position || i + 1}</td>
              <td><span class="lb-table__flag">${c.flag}</span>${c.name}</td>
              <td class="lb-table__score">${c.scoreDisplay}</td>
              ${showRounds ? [0, 1, 2, 3].map((r) => `<td>${c.rounds[r]?.score ?? '-'}</td>`).join('') : ''}
              <td class="lb-table__status">${c.status}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  function showScorecard(competitor) {
    const panel = $('#scorecard-panel');
    if (!panel || !competitor) return;
    panel.hidden = false;
    $('#sc-player-name').innerHTML = `${competitor.flag} ${competitor.name} — ${competitor.scoreDisplay}`;

    const rounds = competitor.rounds || [];
    $('#sc-rounds').innerHTML = rounds.map((r, i) => `
      <button class="sc-round-btn ${i === rounds.length - 1 ? 'active' : ''}" data-round="${i}">
        R${r.round} <strong>${r.score}</strong>
      </button>
    `).join('') || '<p>No round data available.</p>';

    function showRound(idx) {
      const round = rounds[idx];
      if (!round) return;
      $$('.sc-round-btn').forEach((b) => b.classList.toggle('active', Number(b.dataset.round) === idx));
      $('#sc-holes').innerHTML = round.holes.length ? `
        <div class="sc-holes-grid">
          ${round.holes.map((h) => {
            const par = h.toPar;
            const cls = par === '-1' || par === '-2' ? 'sc-hole--birdie' : par === '+1' || par === '+2' ? 'sc-hole--bogey' : '';
            return `<div class="sc-hole ${cls}"><span class="sc-hole__num">${h.hole}</span><span class="sc-hole__str">${h.strokes}</span><span class="sc-hole__par">${par}</span></div>`;
          }).join('')}
        </div>
        <p class="sc-holes-meta">Birdies: ${round.birdies} · Round total: ${round.score}</p>
      ` : '<p>Hole-by-hole data not available.</p>';
    }

    if (rounds.length) showRound(rounds.length - 1);
    $$('.sc-round-btn').forEach((btn) => btn.addEventListener('click', () => showRound(Number(btn.dataset.round))));
    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function closeScorecard() {
    const panel = $('#scorecard-panel');
    if (panel) panel.hidden = true;
    state.selectedPlayer = null;
  }

  async function selectTournament(id) {
    setView('leaderboard');
    const seed = PGA_DATA.tournaments.find((t) => t.id === id);
    $('#leaderboard-content').innerHTML = '<p class="empty-state">Loading tournament…</p>';
    try {
      const t = await PGAApi.getTournamentById(id);
      state.selectedTournament = t || { ...seed, competitors: [] };
      renderTournamentDetail(state.selectedTournament);
    } catch {
      state.selectedTournament = seed;
      renderTournamentDetail(seed, true);
    }
  }

  function renderTournamentDetail(t, offline = false) {
    const seed = PGA_DATA.tournaments.find((x) => x.id === t.id) || t;
    const competitors = t.competitors ?? [];

    $('#leaderboard-content').innerHTML = `
      <div class="lb-header">
        <div>
          <button class="btn btn--ghost btn--sm" id="lb-back-btn">← Back to Live</button>
          <h2>${t.name || seed.name}</h2>
          <p class="lb-header__meta">${formatDateRange(t.startDate || seed.startDate, t.endDate || seed.endDate)} · ${t.status || seed.status}</p>
        </div>
        ${tournamentBadge(seed)}
      </div>
      ${offline ? '<p class="offline-notice">Showing saved results — live scorecard unavailable.</p>' : ''}
      ${seed.winner ? `<p class="tournament-winner">🏆 Winner: <strong>${seed.winner}</strong> (${seed.winnerScore || ''})</p>` : ''}
      <div class="table-wrap">${competitors.length ? renderLeaderboardTable(competitors) : `
        <table class="lb-table lb-table--full">
          <thead><tr><th>Pos</th><th>Player</th><th>Score</th></tr></thead>
          <tbody><tr><td>1</td><td>${seed.winner || 'TBD'}</td><td class="lb-table__score">${seed.winnerScore || '-'}</td></tr></tbody>
        </table>
      `}</div>
      <div id="scorecard-panel" class="scorecard-panel" hidden>
        <div class="scorecard-panel__header">
          <h3 id="sc-player-name"></h3>
          <button class="btn btn--ghost btn--sm" id="sc-close-btn">✕ Close</button>
        </div>
        <div id="sc-rounds" class="sc-rounds"></div>
        <div id="sc-holes" class="sc-holes"></div>
      </div>
    `;

    bindLeaderboardClicks(competitors);
    $('#sc-close-btn')?.addEventListener('click', closeScorecard);
    $('#leaderboard-content .lb-header .btn')?.addEventListener('click', backToLive);
  }

  function bindLeaderboardClicks(competitors) {
    $$('.lb-table--full tbody tr').forEach((row) => {
      row.addEventListener('click', () => {
        const player = competitors.find((c) => c.id === row.dataset.playerId);
        if (player) showScorecard(player);
      });
    });
  }

  function backToLive() {
    state.selectedTournament = null;
    state.searchQuery = '';
    renderLeaderboard();
  }

  /* ── Schedule ── */
  function renderSchedule() {
    const today = new Date().toISOString().slice(0, 10);
    let tournaments = PGA_DATA.tournaments;

    if (state.scheduleFilter === 'majors') tournaments = tournaments.filter((t) => t.isMajor);
    else if (state.scheduleFilter === 'signature') tournaments = tournaments.filter((t) => t.isSignature);
    else if (state.scheduleFilter === 'upcoming') tournaments = tournaments.filter((t) => t.status === 'upcoming');
    else if (state.scheduleFilter === 'completed') tournaments = tournaments.filter((t) => t.status === 'completed');

    const completed = tournaments.filter((t) => t.status === 'completed').length;
    const upcoming = tournaments.filter((t) => t.status === 'upcoming').length;

    $('#schedule-stats').innerHTML = `
      <div class="stat-pill"><strong>${PGA_DATA.tournaments.length}</strong> Events</div>
      <div class="stat-pill"><strong>${completed}</strong> Completed</div>
      <div class="stat-pill"><strong>${upcoming}</strong> Remaining</div>
      <div class="stat-pill"><strong>4</strong> Majors</div>
    `;

    $('#schedule-list').innerHTML = tournaments.map((t) => {
      const isCurrent = state.currentTournament?.id === t.id;
      const isNext = getNextTournament()?.id === t.id;
      return `
        <article class="schedule-card schedule-card--${t.status} ${isCurrent ? 'schedule-card--current' : ''} ${isNext ? 'schedule-card--next' : ''}"
          data-id="${t.id}">
          <div class="schedule-card__dates">
            <span class="schedule-card__month">${new Date(t.startDate + 'T12:00:00').toLocaleDateString('en-US', { month: 'short' })}</span>
            <span class="schedule-card__day">${new Date(t.startDate + 'T12:00:00').getDate()}</span>
          </div>
          <div class="schedule-card__body">
            <div class="schedule-card__top">
              <h3>${t.name}</h3>
              ${tournamentBadge(t)}
              ${isCurrent ? '<span class="badge badge--live">Live</span>' : ''}
              ${isNext ? '<span class="badge badge--next">Next</span>' : ''}
            </div>
            <p class="schedule-card__range">${formatDateRange(t.startDate, t.endDate)}</p>
            ${t.winner && t.winner !== 'Canceled' ? `<p class="schedule-card__winner">🏆 ${t.winner} (${t.winnerScore || ''})</p>` : ''}
            ${t.status === 'cancelled' ? '<p class="schedule-card__cancelled">Event cancelled</p>' : ''}
          </div>
          <span class="schedule-card__status">${t.status}</span>
        </article>
      `;
    }).join('');

    $$('.schedule-card').forEach((card) => {
      card.addEventListener('click', () => {
        if (card.classList.contains('schedule-card--upcoming')) return;
        selectTournament(card.dataset.id);
      });
    });
  }

  /* ── Standings ── */
  function renderStandings() {
    const tab = state.standingsTab || 'fedex';
    $$('.standings-tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));

    if (tab === 'fedex') {
      $('#standings-content').innerHTML = `
        <table class="lb-table lb-table--full">
          <thead>
            <tr><th>Rank</th><th>Player</th><th>Points</th><th>Wins</th><th>Top 10</th><th>Events</th></tr>
          </thead>
          <tbody>
            ${PGA_DATA.fedexStandings.map((p, i) => `
              <tr class="${i < 3 ? 'lb-table__leader' : ''}">
                <td>${p.rank}</td>
                <td>${p.name}</td>
                <td class="lb-table__score">${p.points.toLocaleString()}</td>
                <td>${p.wins}</td>
                <td>${p.top10}</td>
                <td>${p.events}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    } else {
      $('#standings-content').innerHTML = `
        <table class="lb-table lb-table--full">
          <thead>
            <tr><th>Rank</th><th></th><th>Player</th><th>Country</th><th>Avg Points</th><th>Change</th></tr>
          </thead>
          <tbody>
            ${PGA_DATA.owgr.map((p) => `
              <tr class="${p.rank <= 3 ? 'lb-table__leader' : ''}">
                <td>${p.rank}</td>
                <td>${p.flag}</td>
                <td>${p.name}</td>
                <td>${p.country}</td>
                <td class="lb-table__score">${p.avgPoints}</td>
                <td class="${p.change > 0 ? 'change-up' : p.change < 0 ? 'change-down' : ''}">${p.change > 0 ? '▲' : p.change < 0 ? '▼' : '—'}${Math.abs(p.change) || ''}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    }
  }

  function setStandingsTab(tab) {
    state.standingsTab = tab;
    renderStandings();
  }

  /* ── Players ── */
  function renderPlayers() {
    const countEl = $('#players-count');
    if (countEl) countEl.textContent = `${PGA_DATA.players.length} players tracked this season`;
    let players = [...PGA_DATA.players].sort((a, b) => (a.fedexRank || 999) - (b.fedexRank || 999));
    if (state.searchQuery) {
      players = players.filter((p) => p.name.toLowerCase().includes(state.searchQuery));
    }

    $('#players-grid').innerHTML = players.map((p) => `
      <article class="player-card">
        <div class="player-card__header">
          <span class="player-card__flag">${p.flag || '🏳️'}</span>
          <div>
            <h3>${p.name}</h3>
            <span class="player-card__country">${p.country || ''}</span>
          </div>
        </div>
        <div class="player-card__stats">
          ${p.fedexRank ? `<div><span class="stat-label">FedEx</span><span class="stat-value">#${p.fedexRank}</span></div>` : ''}
          ${p.owgr ? `<div><span class="stat-label">OWGR</span><span class="stat-value">#${p.owgr}</span></div>` : ''}
          <div><span class="stat-label">Wins</span><span class="stat-value">${p.wins || 0}</span></div>
          <div><span class="stat-label">Points</span><span class="stat-value">${(p.fedexPoints || 0).toLocaleString()}</span></div>
        </div>
      </article>
    `).join('') || '<p class="empty-state">No players match your search.</p>';
  }

  return {
    init,
    setView,
    filterLeaderboard,
    closeScorecard,
    backToLive,
    setStandingsTab,
    selectTournament,
  };
})();

document.addEventListener('DOMContentLoaded', () => Tracker.init());