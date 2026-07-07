/* PGA Tour Tracker — ESPN API Client */

const ESPN_BASE = 'https://site.api.espn.com/apis/site/v2/sports/golf/pga';

const COUNTRY_FLAGS = {
  USA: '🇺🇸', US: '🇺🇸', 'United States': '🇺🇸',
  ENG: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', England: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
  NIR: '🇮🇪', IRL: '🇮🇪', Ireland: '🇮🇪', 'Northern Ireland': '🇮🇪',
  ESP: '🇪🇸', Spain: '🇪🇸',
  JPN: '🇯🇵', Japan: '🇯🇵',
  KOR: '🇰🇷', 'South Korea': '🇰🇷', 'Republic of Korea': '🇰🇷',
  SWE: '🇸🇪', Sweden: '🇸🇪',
  NOR: '🇳🇴', Norway: '🇳🇴',
  AUS: '🇦🇺', Australia: '🇦🇺',
  CAN: '🇨🇦', Canada: '🇨🇦',
  COL: '🇨🇴', Colombia: '🇨🇴',
  NZL: '🇳🇿', 'New Zealand': '🇳🇿',
  GER: '🇩🇪', Germany: '🇩🇪',
  FRA: '🇫🇷', France: '🇫🇷',
  ITA: '🇮🇹', Italy: '🇮🇹',
  CHN: '🇨🇳', China: '🇨🇳',
  TPE: '🇹🇼', Taiwan: '🇹🇼',
  RSA: '🇿🇦', 'South Africa': '🇿🇦',
  ARG: '🇦🇷', Argentina: '🇦🇷',
  MEX: '🇲🇽', Mexico: '🇲🇽',
  DEN: '🇩🇰', Denmark: '🇩🇰',
  BEL: '🇧🇪', Belgium: '🇧🇪',
  AUT: '🇦🇹', Austria: '🇦🇹',
  CHI: '🇨🇱', Chile: '🇨🇱',
  IND: '🇮🇳', India: '🇮🇳',
  SCO: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', Scotland: '🏴󠁧󠁢󠁳󠁣󠁴󠁿',
  WAL: '🏴󠁧󠁢󠁷󠁬󠁳󠁿', Wales: '🏴󠁧󠁢󠁷󠁬󠁳󠁿',
};

const PGAApi = {
  cache: new Map(),
  cacheTTL: 60000,

  async fetch(endpoint) {
    const key = endpoint;
    const cached = this.cache.get(key);
    if (cached && Date.now() - cached.ts < this.cacheTTL) return cached.data;

    const res = await fetch(`${ESPN_BASE}${endpoint}`);
    if (!res.ok) throw new Error(`ESPN API error: ${res.status}`);
    const data = await res.json();
    this.cache.set(key, { data, ts: Date.now() });
    return data;
  },

  async getScoreboard(dates) {
    const q = dates ? `?dates=${dates}` : '';
    return this.fetch(`/scoreboard${q}`);
  },

  async getCalendar() {
    const data = await this.getScoreboard();
    return data.leagues?.[0]?.calendar ?? [];
  },

  parseEvent(event) {
    if (!event) return null;
    const comp = event.competitions?.[0] ?? {};
    const status = event.status?.type?.description ?? comp.status?.type?.description ?? 'Scheduled';
    const statusState = event.status?.type?.state ?? 'pre';

    return {
      id: event.id,
      name: event.name,
      shortName: event.shortName,
      startDate: event.date?.slice(0, 10),
      endDate: event.endDate?.slice(0, 10),
      status,
      statusState,
      round: comp.round?.number ?? null,
      purse: comp.displayPurse ?? comp.purse ?? null,
      course: comp.course?.name ?? comp.venue?.fullName ?? '',
      competitors: this.parseCompetitors(comp.competitors ?? []),
    };
  },

  parseCompetitors(competitors) {
    return competitors.map((c) => {
      const athlete = c.athlete ?? {};
      const flagAlt = athlete.flag?.alt ?? athlete.citizenship ?? '';
      const rounds = (c.linescores ?? []).map((r) => ({
        round: r.period,
        score: r.displayValue,
        total: r.value,
        holes: (r.linescores ?? []).map((h) => ({
          hole: h.period,
          strokes: h.displayValue,
          toPar: h.scoreType?.displayValue ?? '',
        })),
        birdies: r.statistics?.categories?.[0]?.stats?.[0]?.displayValue ?? '0',
        bogeys: r.statistics?.categories?.[0]?.stats?.[4]?.displayValue ?? '0',
      }));

      return {
        id: c.id,
        position: c.order,
        name: athlete.displayName ?? athlete.fullName ?? 'Unknown',
        shortName: athlete.shortName ?? '',
        score: c.score,
        scoreDisplay: this.formatScore(c.score),
        flag: COUNTRY_FLAGS[flagAlt] ?? '🏳️',
        flagUrl: athlete.flag?.href ?? null,
        country: flagAlt,
        rounds,
        status: c.status?.displayValue ?? (rounds.length >= 4 ? 'F' : rounds.length ? `R${rounds.length}` : '-'),
      };
    });
  },

  formatScore(score) {
    if (score === undefined || score === null || score === '') return '-';
    const n = Number(score);
    if (Number.isNaN(n)) return String(score);
    if (n === 0) return 'E';
    return n > 0 ? `+${n}` : `${n}`;
  },

  async getCurrentTournament() {
    const data = await this.getScoreboard();
    const event = data.events?.[0];
    return event ? this.parseEvent(event) : null;
  },

  async getTournamentByDate(dateStr) {
    const yyyymmdd = dateStr.replace(/-/g, '');
    const data = await this.getScoreboard(yyyymmdd);
    const event = data.events?.[0];
    return event ? this.parseEvent(event) : null;
  },

  async getTournamentById(id) {
    const t = PGA_DATA.tournaments.find((x) => x.id === id);
    if (!t) return null;
    return this.getTournamentByDate(t.startDate);
  },
};