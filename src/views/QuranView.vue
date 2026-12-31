<template>
  <div class="quran-page min-h-full bg-ramadan-bg pb-6">
    <header
      class="ramadan-themed-header bg-ramadan-teal text-white px-5 pt-6 pb-5 rounded-b-3xl sticky top-0 z-20"
    >
      <RamadanOrnaments variant="header" />
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-lg font-bold">
            {{
              selectedSurah ? selectedSurah.namaLatin : "Al-Quran & Murottal"
            }}
          </h1>
          <p class="text-xs text-teal-100/80">
            {{
              selectedSurah
                ? `${selectedSurah.arti} • ${selectedSurah.jumlahAyat} Ayat`
                : "Sumber: API EQuran.id"
            }}
          </p>
        </div>
        <button
          v-if="selectedSurah"
          @click="closeSurah"
          class="px-3 py-1.5 bg-white/15 rounded-full text-xs font-medium"
        >
          Kembali
        </button>
      </div>

      <!-- Search Bar -->
      <div v-if="!selectedSurah" class="mt-4">
        <SmartSearchBar
          v-model="searchQuery"
          :items="surahs"
          item-key="nomor"
          placeholder="Cari nama surat... (mis: fatiha, baqoroh)"
          :get-label="(s) => s.namaLatin"
          :get-sublabel="(s) => `${s.arti} • ${s.jumlahAyat} Ayat`"
          :get-search-text="(s) => `${s.namaLatin} ${s.arti}`"
          @select="(s) => openSurah(s.nomor)"
        />
      </div>
    </header>

    <!-- Loading -->
    <div v-if="loading" class="p-10 text-center text-sm text-slate-500">
      Memuat data Al-Quran...
    </div>
    <div
      v-else-if="errorMessage"
      class="m-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-center"
    >
      <p class="text-sm font-semibold text-amber-900">{{ errorMessage }}</p>
      <button
        @click="loadSurahs"
        class="mt-3 rounded-full bg-ramadan-teal px-5 py-2 text-xs font-semibold text-white"
      >
        Coba lagi
      </button>
    </div>

    <!-- Daftar Surat -->
    <div v-else-if="!selectedSurah" class="p-4 space-y-2.5">
      <div
        v-for="surah in filteredSurahs"
        :key="surah.nomor"
        @click="openSurah(surah.nomor)"
        class="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between cursor-pointer hover:border-ramadan-teal transition"
      >
        <div class="flex items-center gap-3.5">
          <div
            class="w-9 h-9 rounded-xl bg-ramadan-teal/10 text-ramadan-teal font-bold text-xs flex items-center justify-center"
          >
            {{ surah.nomor }}
          </div>
          <div>
            <h3 class="text-sm font-bold text-slate-800">
              {{ surah.namaLatin }}
            </h3>
            <p class="text-[11px] text-slate-500">
              {{ surah.tempatTurun }} • {{ surah.jumlahAyat }} Ayat
            </p>
          </div>
        </div>
        <span class="font-arabic text-xl text-ramadan-teal font-bold">{{
          surah.nama
        }}</span>
      </div>
    </div>

    <!-- Detail Surat & Murottal -->
    <div v-else class="p-4 space-y-4">
      <div
        class="rounded-2xl bg-emerald-50 border border-emerald-100 p-3 text-xs text-emerald-800"
      >
        {{
          readSaved
            ? "✓ Aktivitas membaca surat ini sudah otomatis tercatat di Riwayat."
            : readingStatus
        }}
      </div>
      <!-- List Ayat -->
      <div
        v-for="ayat in selectedSurah.ayat"
        :key="ayat.nomorAyat"
        class="bg-white p-4 rounded-2xl shadow-sm border border-slate-100"
      >
        <div class="flex items-center justify-between mb-3">
          <span
            class="w-7 h-7 rounded-full bg-ramadan-teal text-white text-xs font-bold flex items-center justify-center"
            >{{ ayat.nomorAyat }}</span
          >
        </div>
        <p
          class="font-arabic text-right text-2xl leading-[2.2] text-ramadan-dark"
        >
          {{ ayat.teksArab }}
        </p>
        <p class="text-xs text-ramadan-teal font-medium mt-3">
          {{ ayat.teksLatin }}
        </p>
        <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">
          {{ ayat.teksIndonesia }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { api } from "../services/api";
import { recordActivity } from "../services/activity";
import RamadanOrnaments from "../components/RamadanOrnaments.vue";
import SmartSearchBar from "../components/SmartSearchBar.vue";
import { fuzzyFilter } from "../services/fuzzySearch";

const surahs = ref([]);
const selectedSurah = ref(null);
const searchQuery = ref("");
const loading = ref(false);
const errorMessage = ref("");
const readSaved = ref(false);
const readingStatus = ref(
  "Mulai membaca ayat dan gulir hingga bagian akhir. Aktivitas akan tercatat otomatis setelah sesi membaca terdeteksi.",
);
let readingStartedAt = 0;
let readingTimer = null;
let scrollContainer = null;

function tryAutoRecordReading() {
  if (!selectedSurah.value || readSaved.value || !readingStartedAt) return;
  const elapsed = Date.now() - readingStartedAt;
  const nearEnd =
    scrollContainer &&
    scrollContainer.scrollTop + scrollContainer.clientHeight >=
      scrollContainer.scrollHeight - 180;
  if (elapsed >= 30000 && nearEnd) {
    recordActivity("quran", {
      surahNumber: Number(selectedSurah.value.nomor),
      surahName: selectedSurah.value.namaLatin,
      title: `Membaca ${selectedSurah.value.namaLatin}`,
      durationSeconds: Math.round(elapsed / 1000),
      autoDetected: true,
    });
    readSaved.value = true;
    readingStatus.value = "Aktivitas membaca berhasil dicatat otomatis.";
    window.removeEventListener("scroll", tryAutoRecordReading, true);
    if (readingTimer) window.clearInterval(readingTimer);
  } else if (elapsed < 30000) {
    readingStatus.value = `Sesi membaca terdeteksi. Pencatatan otomatis aktif setelah 30 detik (${Math.max(0, Math.ceil((30000 - elapsed) / 1000))} detik lagi).`;
  } else {
    readingStatus.value =
      "Gulir sampai bagian akhir surat untuk menyimpan aktivitas membaca secara otomatis.";
  }
}

function startReadingSession() {
  readingStartedAt = Date.now();
  readSaved.value = false;
  readingStatus.value =
    "Sesi membaca dimulai. Aktivitas akan dicatat setelah membaca minimal 30 detik dan mencapai bagian akhir surat.";
  scrollContainer = document.getElementById("main-scroll");
  window.addEventListener("scroll", tryAutoRecordReading, true);
  if (readingTimer) window.clearInterval(readingTimer);
  readingTimer = window.setInterval(tryAutoRecordReading, 3000);
}

function prepareMurottal() {
  const surah = selectedSurah.value;
  const src =
    surah?.audioFull?.["05"] || Object.values(surah?.audioFull || {})[0];
  if (!src) return;
  window.dispatchEvent(
    new CustomEvent("ramadan:play-audio", {
      detail: {
        kind: "quran",
        title: surah.namaLatin,
        subtitle: `Murottal • ${surah.jumlahAyat} ayat`,
        src,
      },
    }),
  );
}

const filteredSurahs = computed(() => {
  if (!searchQuery.value.trim()) return surahs.value;
  return fuzzyFilter(
    surahs.value,
    searchQuery.value,
    (s) => `${s.namaLatin} ${s.arti}`,
  );
});

const openSurah = async (nomor) => {
  loading.value = true;
  errorMessage.value = "";
  try {
    selectedSurah.value = await api.getSurahDetail(nomor);
    startReadingSession();
    prepareMurottal();
  } catch (error) {
    errorMessage.value =
      error.message || "Surat gagal dimuat. Periksa koneksi internet.";
  } finally {
    loading.value = false;
  }
};

const closeSurah = () => {
  window.removeEventListener("scroll", tryAutoRecordReading, true);
  if (readingTimer) window.clearInterval(readingTimer);
  readingTimer = null;
  readingStartedAt = 0;
  selectedSurah.value = null;
  readSaved.value = false;
};

const loadSurahs = async () => {
  loading.value = true;
  errorMessage.value = "";
  try {
    surahs.value = await api.getSurahs();
    if (!surahs.value.length) throw new Error("Daftar surat belum tersedia.");
  } catch (error) {
    errorMessage.value =
      error.message || "Al-Qur'an gagal dimuat. Periksa koneksi internet.";
  } finally {
    loading.value = false;
  }
};
onMounted(loadSurahs);
onUnmounted(() => {
  window.removeEventListener("scroll", tryAutoRecordReading, true);
  if (readingTimer) window.clearInterval(readingTimer);
});
</script>

<style scoped>
.quran-page .w-9.h-9.rounded-xl {
  background: rgba(13, 105, 91, 0.08);
  color: #0b4640;
  border: 1px solid rgba(201, 161, 74, 0.35);
}

/* Paksa header tetap menempel di atas (kalahkan position: relative di style.css) */
.quran-page > header.ramadan-themed-header {
  position: sticky !important;
  top: 0 !important;
  z-index: 30 !important;
}
</style>
