const EQURAN_BASE = "https://equran.id/api/v2";
const MYQURAN_BASE = "https://api.myquran.com/v2";

const DEFAULT_DOAS = [
  {
    id: 1,
    judul: "Niat Puasa Ramadhan",
    arab: "نَوَيْتُ صَوْمَ غَدٍ عَنْ أَدَاءِ فَرْضِ شَهْرِ رَمَضَانَ هَذِهِ السَّنَةِ لِلَّهِ تَعَالَى",
    latin:
      "Nawaitu shauma ghadin ‘an ada’i fardhi syahri ramadhana hadzihis sanati lillahi ta’ala.",
    terjemah:
      "Aku berniat puasa esok hari untuk menunaikan kewajiban bulan Ramadhan tahun ini karena Allah Ta’ala.",
  },
  {
    id: 2,
    judul: "Doa Berbuka Puasa",
    arab: "اللَّهُمَّ لَكَ صُمْتُ وَبِكَ آمَنْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ بِرَحْمَتِكَ يَا أَرْحَمَ الرَّاحِمِينَ",
    latin:
      "Allahumma laka shumtu wa bika amantu wa ‘ala rizqika afthartu birahmatika ya arhamar rahimin.",
    terjemah:
      "Ya Allah, untuk-Mu aku berpuasa, kepada-Mu aku beriman, dan dengan rezeki-Mu aku berbuka, dengan rahmat-Mu wahai Yang Maha Pengasih.",
  },
  {
    id: 3,
    judul: "Doa Berbuka Puasa (Shahih Abu Dawud)",
    arab: "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ",
    latin: "Dzahabazh zhama’u wabtallatil ‘uruqu wa tsabatal ajru insya Allah.",
    terjemah:
      "Telah hilang rasa haus, urat-urat telah basah, dan pahala telah ditetapkan insya Allah.",
  },
  {
    id: 4,
    judul: "Doa Malam Lailatul Qadar",
    arab: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
    latin: "Allahumma innaka ‘afuwwun tuhibbul ‘afwa fa’fu ‘anni.",
    terjemah:
      "Ya Allah, sesungguhnya Engkau Maha Pemaaf dan menyukai permintaan maaf, maka maafkanlah aku.",
  },
  {
    id: 5,
    judul: "Doa Sebelum Makan Sahur",
    arab: "اَللّٰهُمَّ بَارِكْ لَنَا فِيْمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ",
    latin: "Allahumma barik lana fiima razaqtana wa qina ‘adzaban nar.",
    terjemah:
      "Ya Allah, berkahilah kami dalam rezeki yang telah Engkau berikan kepada kami dan peliharalah kami dari siksa api neraka.",
  },
  {
    id: 6,
    judul: "Doa Sapu Jagat (Kebaikan Dunia & Akhirat)",
    arab: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    latin:
      "Rabbana atina fid dunya hasanah wa fil akhirati hasanah wa qina ‘adzaban nar.",
    terjemah:
      "Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, serta peliharalah kami dari siksa api neraka.",
  },
  {
    id: 7,
    judul: "Doa Kedua Orang Tua",
    arab: "رَبِّ اغْفِرْ لِيْ وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِيْ صَغِيْرَا",
    latin: "Rabbighfir li waliwalidayya warhamhuma kama rabbayani shaghira.",
    terjemah:
      "Wahai Tuhanku, ampunilah aku dan kedua orang tuaku, sayangilah mereka sebagaimana mereka menyayangiku di waktu kecil.",
  },
  {
    id: 8,
    judul: "Doa Memohon Hati yang Teguh (Istiqamah)",
    arab: "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ",
    latin: "Ya muqallibal qulub tsabbit qalbi ‘ala dinik.",
    terjemah:
      "Wahai Dzat yang membolak-balikkan hati, teguhkanlah hatiku di atas agama-Mu.",
  },
];

async function request(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error(`Permintaan gagal (${response.status})`);
    const json = await response.json();
    if (json?.code && json.code >= 400)
      throw new Error(json.message || "API mengembalikan kesalahan");
    return json;
  } finally {
    clearTimeout(timer);
  }
}

export const api = {
  async getSurahs() {
    const json = await request(`${EQURAN_BASE}/surat`);
    return Array.isArray(json.data) ? json.data : [];
  },

  async getSurahDetail(nomor) {
    const json = await request(`${EQURAN_BASE}/surat/${Number(nomor)}`);
    if (!json.data) throw new Error("Detail surat tidak tersedia");
    return json.data;
  },

  async getDoas() {
    try {
      const json = await request("https://equran.id/api/doa");
      const list = Array.isArray(json) ? json : json.data || [];
      if (!list.length) return DEFAULT_DOAS;
      return list.map((item, idx) => ({
        id: item.id || idx + 1,
        grup: item.grup || "Doa & Dzikir",
        judul: item.nama || item.judul || item.doa || "Doa & Dzikir Harian",
        arab: item.ar || item.arab || item.ayat || "",
        latin: item.tr || item.latin || "",
        terjemah: item.idn || item.terjemah || item.artinya || "",
        tentang: item.tentang || "",
      }));
    } catch {
      return DEFAULT_DOAS;
    }
  },

  async getJadwalSholat(
    cityId = "1618",
    year = new Date().getFullYear(),
    month = new Date().getMonth() + 1,
  ) {
    const paddedMonth = String(month).padStart(2, "0");
    const json = await request(
      `${MYQURAN_BASE}/sholat/jadwal/${encodeURIComponent(cityId)}/${year}/${paddedMonth}`,
    );
    if (!json.status || !json.data) {
      throw new Error("Jadwal sholat & imsakiyah tidak dapat dimuat");
    }
    return json.data;
  },

  async getRadioStations(state = "East Java") {
    const base = "https://de1.api.radio-browser.info/json/stations/search";
    const makeParams = (includeState) => {
      const params = new URLSearchParams({
        countrycode: "ID",
        hidebroken: "true",
        order: "clickcount",
        reverse: "true",
        limit: "30",
      });
      if (includeState) params.set("state", includeState);
      return params.toString();
    };

    let stations = [];
    for (const region of [state, "Jawa Timur", null]) {
      try {
        const response = await request(`${base}?${makeParams(region)}`);
        stations = Array.isArray(response) ? response : [];
        if (stations.length) break;
      } catch (error) {
        if (region === null) throw error;
      }
    }

    return stations
      .filter((station) => {
        const url = station.url_resolved || station.url || "";
        return (
          url.startsWith("https://") &&
          !url.includes("a2.siar.us") && // blokir host SSL expired
          Number(station.lastcheckok) !== 0
        );
      })
      .map((station) => ({
        ...station,
        url_resolved: (station.url_resolved || station.url).replace(
          /([^:]\/)\/+/g,
          "$1",
        ),
      }));
  },

  async getKotaIndonesia() {
    const json = await request(`${MYQURAN_BASE}/sholat/kota/semua`);
    return json.data || [];
  },
};

export { DEFAULT_DOAS };
