export const TRACKS = {
  antigua: {
    title: "Bossa Antigua",
    file: "bossa-antigua.mp3",
    mix: 0.38,
    url: "https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1700069"
  },
  bossabossa: {
    title: "BossaBossa",
    file: "bossabossa-ext.mp3",
    mix: 0.28,
    url: "https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1600055"
  },
  casa: {
    title: "Casa Bossa Nova",
    file: "casa-bossa-nova-ext.mp3",
    mix: 0.23,
    url: "https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1600012"
  }
};

export const TRACK_BY_FILM = {
  atombau: "antigua",
  bindung: "bossabossa",
  redox: "casa",
  saeuren: "antigua",
  organik: "bossabossa",
  "deep-pse": "casa",
  "deep-ionen": "antigua",
  "deep-redox": "bossabossa",
  "deep-ph": "casa",
  "deep-energie": "antigua",
  "deep-organik": "bossabossa",
  "deep-mol": "casa",
  "deep-elektro": "antigua",
  "deep-salzbildung": "casa"
};

export function trackForFilm(id) {
  return TRACKS[TRACK_BY_FILM[id] || "antigua"];
}
