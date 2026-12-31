<template>
  <div class="journal-page min-h-full bg-ramadan-bg pb-6">
    <header
      class="ramadan-themed-header bg-ramadan-teal text-white px-5 pt-6 pb-5 rounded-b-3xl sticky top-0 z-20"
    >
      <RamadanOrnaments variant="header" />
      <h1 class="text-lg font-bold">Jurnal Ibadah Harian</h1>
      <p class="text-xs text-teal-100/80">{{ todayDate }}</p>
    </header>

    <div class="p-5 space-y-4">
      <!-- Target Tadarus (Dipindahkan dari Beranda) -->
      <div
        class="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 space-y-3"
      >
        <div class="flex items-center justify-between gap-2">
          <div>
            <h2 class="text-sm font-bold text-slate-800">Target Tadarus</h2>
            <p class="text-[11px] text-slate-500">
              Progres bacaan Al-Qur'an hari ini
            </p>
          </div>
          <span
            class="px-2.5 py-1 rounded-full bg-violet-50 text-violet-700 text-xs font-bold tabular-nums"
          >
            {{ tadarusToday }} / {{ tadarusTarget }} hal
          </span>
        </div>

        <div class="h-2 rounded-full bg-slate-100 overflow-hidden">
          <div
            class="h-full rounded-full bg-violet-600 transition-all duration-300"
            :style="{ width: `${tadarusProgress}%` }"
          ></div>
        </div>

        <div class="flex items-center gap-2 pt-1">
          <button
            @click="tadarusModal = true"
            class="flex-1 py-2.5 rounded-full bg-ramadan-teal text-white text-xs font-semibold active:scale-95 transition"
          >
            + Catat Tadarus
          </button>
          <button
            @click="editTargetModal = true"
            class="px-4 py-2.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold active:scale-95 transition"
          >
            Atur Target
          </button>
        </div>
      </div>

      <!-- Checklist Ibadah -->
      <div
        class="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 space-y-3"
      >
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-bold text-slate-800">Checklist Ibadah</h2>
          <span class="text-xs font-bold text-ramadan-teal">
            {{ completedCount }}/{{ checklist.length }}
          </span>
        </div>
        <div class="h-2 rounded-full bg-slate-100 overflow-hidden">
          <div
            class="h-full rounded-full bg-ramadan-gold transition-all duration-300"
            :style="{ width: `${progress}%` }"
          ></div>
        </div>

        <label
          v-for="(item, idx) in checklist"
          :key="idx"
          class="flex items-center justify-between p-3 rounded-2xl bg-slate-50 cursor-pointer"
        >
          <span class="text-sm font-medium text-slate-700">{{
            item.label
          }}</span>
          <input
            type="checkbox"
            v-model="item.done"
            @change="saveJournal"
            class="w-5 h-5 accent-ramadan-teal rounded"
          />
        </label>
      </div>

      <!-- Catatan & Refleksi -->
      <div class="bg-white rounded-3xl p-4 shadow-sm border border-slate-100">
        <h2 class="text-sm font-bold text-slate-800 mb-2">
          Catatan & Refleksi Hari Ini
        </h2>
        <textarea
          v-model="notes"
          rows="4"
          placeholder="Tulis syukur, target, atau evaluasi ibadah hari ini..."
          class="w-full p-3 rounded-2xl bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-ramadan-teal/30"
        ></textarea>
        <button
          @click="saveJournal"
          class="mt-3 w-full py-2.5 rounded-full bg-ramadan-gold text-white font-semibold text-sm shadow-md active:scale-95 transition"
        >
          Simpan Jurnal
        </button>
        <p
          v-if="savedMsg"
          class="text-center text-xs text-emerald-600 font-medium mt-2"
        >
          Jurnal berhasil disimpan!
        </p>
      </div>
    </div>

    <!-- Modal Pencatatan Tadarus -->
    <div
      v-if="tadarusModal"
      class="fixed inset-0 bg-black/55 backdrop-blur-sm z-[70] flex items-center justify-center p-5"
      @click.self="tadarusModal = false"
    >
      <form
        class="bg-white rounded-3xl p-5 max-w-sm w-full shadow-2xl"
        @submit.prevent="saveTadarus"
      >
        <h3 class="text-base font-bold text-ramadan-dark">Catat Tadarus</h3>
        <p class="text-xs text-slate-500 mt-1">
          Masukkan jumlah halaman yang sudah dibaca hari ini.
        </p>
        <label class="block text-xs font-semibold text-slate-700 mt-4">
          Jumlah halaman
        </label>
        <input
          v-model.number="tadarusPages"
          type="number"
          min="1"
          max="604"
          required
          class="w-full mt-1 rounded-xl bg-slate-50 border border-slate-200 px-3 py-3 text-sm"
        />
        <label class="block text-xs font-semibold text-slate-700 mt-3">
          Catatan (opsional)
        </label>
        <input
          v-model="tadarusNote"
          type="text"
          maxlength="120"
          placeholder="Contoh: Al-Baqarah halaman 10–15"
          class="w-full mt-1 rounded-xl bg-slate-50 border border-slate-200 px-3 py-3 text-sm"
        />
        <div class="flex gap-2 mt-5">
          <button
            type="button"
            @click="tadarusModal = false"
            class="flex-1 py-2.5 rounded-full bg-slate-100 text-slate-600 text-sm font-semibold"
          >
            Batal
          </button>
          <button
            type="submit"
            class="flex-1 py-2.5 rounded-full bg-ramadan-teal text-white text-sm font-semibold"
          >
            Simpan
          </button>
        </div>
      </form>
    </div>

    <!-- Modal Atur Target Harian -->
    <div
      v-if="editTargetModal"
      class="fixed inset-0 bg-black/55 backdrop-blur-sm z-[70] flex items-center justify-center p-5"
      @click.self="editTargetModal = false"
    >
      <form
        class="bg-white rounded-3xl p-5 max-w-sm w-full shadow-2xl"
        @submit.prevent="saveTadarusTarget"
      >
        <h3 class="text-base font-bold text-ramadan-dark">
          Atur Target Harian
        </h3>
        <p class="text-xs text-slate-500 mt-1">
          Tentukan target halaman tadarus per hari.
        </p>
        <label class="block text-xs font-semibold text-slate-700 mt-4">
          Target halaman / hari
        </label>
        <input
          v-model.number="targetInput"
          type="number"
          min="1"
          max="604"
          required
          class="w-full mt-1 rounded-xl bg-slate-50 border border-slate-200 px-3 py-3 text-sm"
        />
        <div class="flex gap-2 mt-5">
          <button
            type="button"
            @click="editTargetModal = false"
            class="flex-1 py-2.5 rounded-full bg-slate-100 text-slate-600 text-sm font-semibold"
          >
            Batal
          </button>
          <button
            type="submit"
            class="flex-1 py-2.5 rounded-full bg-ramadan-teal text-white text-sm font-semibold"
          >
            Simpan Target
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { dateKey, readActivities, recordActivity } from "../services/activity";
import RamadanOrnaments from "../components/RamadanOrnaments.vue";

const todayKey = dateKey();
const todayDate = new Date().toLocaleDateString("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

// State Target Tadarus
const tadarusModal = ref(false);
const editTargetModal = ref(false);
const tadarusPages = ref(1);
const tadarusNote = ref("");
const tadarusTarget = ref(
  Math.max(1, Number(localStorage.getItem("tadarusTarget") || 4)),
);
const targetInput = ref(tadarusTarget.value);
const tadarusToday = ref(
  readActivities()
    .filter((a) => a.type === "tadarus" && a.date === todayKey)
    .reduce((sum, a) => sum + Number(a.pages || 0), 0),
);
const tadarusProgress = computed(() =>
  Math.min(100, Math.round((tadarusToday.value / tadarusTarget.value) * 100)),
);

const checklist = ref([
  { label: "Puasa Ramadhan", done: false },
  { label: "Sholat Subuh", done: false },
  { label: "Sholat Dzuhur", done: false },
  { label: "Sholat Ashar", done: false },
  { label: "Sholat Maghrib", done: false },
  { label: "Sholat Isya & Tarawih", done: false },
  { label: "Tadarus Al-Quran", done: false },
  { label: "Sedekah Hari Ini", done: false },
  { label: "Dzikir Pagi", done: false },
  { label: "Dzikir Sore", done: false },
]);

const notes = ref("");
const completedCount = computed(
  () => checklist.value.filter((item) => item.done).length,
);
const progress = computed(() =>
  Math.round((completedCount.value / checklist.value.length) * 100),
);
const savedMsg = ref(false);

const safeReadHistory = () => {
  try {
    const value = JSON.parse(localStorage.getItem("ramadan_journal") || "{}");
    return value && typeof value === "object" ? value : {};
  } catch {
    return {};
  }
};

const saveJournal = () => {
  const history = safeReadHistory();
  history[todayKey] = {
    checklist: checklist.value,
    notes: notes.value,
    completedCount: checklist.value.filter((i) => i.done).length,
    total: checklist.value.length,
  };
  try {
    localStorage.setItem("ramadan_journal", JSON.stringify(history));
  } catch (error) {
    console.error("Gagal menyimpan jurnal:", error);
    savedMsg.value = false;
    return;
  }
  const sholatDone = checklist.value.slice(1, 6).filter((i) => i.done).length;
  try {
    localStorage.setItem("sholatCount", String(sholatDone));
  } catch (error) {
    console.warn("Penyimpanan ringkasan tidak tersedia", error);
  }
  savedMsg.value = true;
  setTimeout(() => (savedMsg.value = false), 2000);
};

function saveTadarus() {
  const pages = Math.max(1, Math.min(604, Number(tadarusPages.value) || 1));
  recordActivity("tadarus", {
    pages,
    note: tadarusNote.value.trim(),
    title: "Tadarus Al-Quran",
  });
  tadarusToday.value += pages;

  // Otomatis centang "Tadarus Al-Quran" di checklist (index 6)
  if (checklist.value[6] && !checklist.value[6].done) {
    checklist.value[6].done = true;
    saveJournal();
  }

  tadarusModal.value = false;
  tadarusPages.value = 1;
  tadarusNote.value = "";
}

function saveTadarusTarget() {
  const val = Math.max(1, Math.min(604, Number(targetInput.value) || 4));
  tadarusTarget.value = val;
  localStorage.setItem("tadarusTarget", String(val));
  editTargetModal.value = false;
}

onMounted(() => {
  const history = safeReadHistory();
  if (history[todayKey]) {
    const saved = history[todayKey];
    checklist.value = checklist.value.map((item, index) => ({
      ...item,
      done: Boolean(saved.checklist?.[index]?.done),
    }));
    notes.value = saved.notes || "";
  }
});
</script>

<style scoped>
.journal-page > header.ramadan-themed-header {
  position: sticky !important;
  top: 0 !important;
  z-index: 30 !important;
}
</style>
