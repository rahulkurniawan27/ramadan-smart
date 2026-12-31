// Normalisasi teks: huruf kecil & hapus tanda baca/apostrof agar pencarian fleksibel
function normalize(text = "") {
  return String(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’`\-_]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Hitung Levenshtein distance (jumlah minimum perubahan huruf)
function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost,
      );
    }
  }
  return dp[m][n];
}

// Hitung skor kemiripan antara query dan target teks (0 = tidak cocok, makin tinggi makin relevan)
export function fuzzyScore(query, target) {
  const q = normalize(query);
  const t = normalize(target);
  if (!q || !t) return 0;

  // Cocok persis / substring langsung
  if (t === q) return 100;
  if (t.startsWith(q)) return 90;
  if (t.includes(q)) return 80;

  // Toleransi typo per kata (sliding window / perbandingan token)
  const qWords = q.split(" ");
  const tWords = t.split(" ");
  let totalScore = 0;

  for (const qw of qWords) {
    let bestWordScore = 0;
    const maxAllowedDist = qw.length <= 4 ? 1 : qw.length <= 7 ? 2 : 3;

    for (const tw of tWords) {
      if (tw.includes(qw)) {
        bestWordScore = Math.max(bestWordScore, 70);
        continue;
      }
      const dist = levenshtein(qw, tw);
      if (dist <= maxAllowedDist) {
        const similarity = 1 - dist / Math.max(qw.length, tw.length);
        bestWordScore = Math.max(bestWordScore, Math.round(similarity * 65));
      }
    }

    if (bestWordScore === 0) return 0;
    totalScore += bestWordScore;
  }

  return Math.round(totalScore / qWords.length);
}

/**
 * Filter & urutkan array data dengan toleransi typo
 * @param {Array} items - daftar objek
 * @param {string} query - kata kunci pencarian
 * @param {Function} getText - fungsi pengambil teks yang dicari, misal (s) => s.namaLatin
 */
export function fuzzyFilter(items, query, getText) {
  if (!query || !query.trim()) return items;

  return items
    .map((item) => ({
      item,
      score: fuzzyScore(query, getText(item)),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);
}
