const CLIP_TTS = window.location.port === '8790' ? '/api/tts' : 'http://localhost:8790/api/tts';
const CLIP_API = window.location.port === '8790' ? '/api/clips' : 'http://localhost:8790/api/clips';
const CLIP_RSS = window.location.port === '8790' ? '/api/podcast/feed.rss' : 'http://localhost:8790/api/podcast/feed.rss';

ClipStudio.init({
  appId: 'pga-masters',
  appName: 'PGA Masters Fan Zone',
  shareTitle: 'PGA Masters — Championship Feed',
  hashtags: '⛳ #PGATour #TheMasters #Golf',
  defaultAnnouncer: 'golf',
  defaultAnnouncerName: 'PGA Announcer',
  ttsUrl: CLIP_TTS,
  clipsApiUrl: CLIP_API,
  podcastFeedUrl: CLIP_RSS,
  filePrefix: 'pga-masters',
  librarySelector: '#clip-library',
});

function pgaClipLine(text, player) {
  return ClipStudio.makeLine(text, player || 'PGA Announcer', 'golf');
}