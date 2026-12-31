<template>
  <div class="menu-page min-h-full bg-ramadan-bg pb-6">
    <!-- Header -->
    <header
      class="ramadan-themed-header bg-ramadan-teal text-white px-5 pt-6 pb-5 rounded-b-3xl sticky top-0 z-20 shadow-md"
    >
      <RamadanOrnaments variant="header" />
      <h1 class="text-lg font-bold">Doa & Dzikir • Info Kajian</h1>
      <div class="flex gap-2 mt-4">
        <button
          @click="activeTab = 'doa'"
          class="flex-1 py-2 rounded-full text-xs font-semibold transition"
          :class="
            activeTab === 'doa'
              ? 'bg-ramadan-gold text-white shadow'
              : 'bg-white/15 text-teal-100'
          "
        >
          Doa & Dzikir ({{ doas.length }})
        </button>
        <button
          @click="activeTab = 'kajian'"
          class="flex-1 py-2 rounded-full text-xs font-semibold transition"
          :class="
            activeTab === 'kajian'
              ? 'bg-ramadan-gold text-white shadow'
              : 'bg-white/15 text-teal-100'
          "
        >
          Info Kajian ({{ kajians.length }})
        </button>
      </div>

      <!-- Kolom Pencarian Doa & Dzikir -->
      <div class="mt-3">
        <SmartSearchBar
          v-model="searchQuery"
          :items="activeList"
          item-key="id"
          :placeholder="
            activeTab === 'doa'
              ? 'Cari doa atau dzikir...'
              : 'Cari info kajian...'
          "
          :get-label="(item) => item.judul"
          :get-sublabel="(item) => item.grup || item.lokasi || ''"
          :get-search-text="
            (item) =>
              `${item.judul || ''} ${item.grup || ''} ${item.terjemah || ''} ${item.pemateri || ''} ${item.lokasi || ''} ${item.kategori || ''}`
          "
          @select="onSelectItem"
        />
      </div>
    </header>

    <div class="p-4 space-y-3.5">
      <!-- Tab Doa & Dzikir -->
      <template v-if="activeTab === 'doa'">
        <!-- Filter Grup -->
        <div
          v-if="!loadingDoa && groups.length > 1"
          class="flex gap-2 overflow-x-auto no-scrollbar pb-1"
        >
          <button
            v-for="g in groups"
            :key="g"
            @click="selectedGroup = g"
            class="shrink-0 px-3 py-1.5 rounded-full text-[11px] font-semibold border transition"
            :class="
              selectedGroup === g
                ? 'bg-ramadan-teal text-white border-ramadan-teal'
                : 'bg-white text-slate-600 border-slate-200'
            "
          >
            {{ g }}
          </button>
        </div>
        <div
          v-else-if="doaError"
          class="text-center py-10 text-xs text-amber-700"
        >
          {{ doaError }}
        </div>

        <div v-if="loadingDoa" class="text-center py-10 text-xs text-slate-500">
          Memuat Doa & Dzikir dari EQuran.id...
        </div>
        <div
          v-else-if="filteredDoas.length === 0"
          class="text-center py-10 text-xs text-slate-500"
        >
          Doa atau dzikir tidak ditemukan.
        </div>
        <details
          v-else
          v-for="doa in filteredDoas"
          :key="doa.id"
          class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden group"
        >
          <summary
            class="list-none cursor-pointer p-4 flex items-center justify-between gap-3 [&::-webkit-details-marker]:hidden"
          >
            <span class="flex items-center gap-3 min-w-0">
              <span
                class="w-8 h-8 shrink-0 rounded-xl bg-ramadan-teal/10 text-ramadan-teal text-xs font-bold flex items-center justify-center"
                >{{ doa.id }}</span
              >
              <span class="min-w-0"
                ><span
                  class="block text-sm font-bold text-ramadan-teal leading-snug"
                  >{{ doa.judul }}</span
                ><span class="block text-[10px] text-slate-400 mt-0.5">{{
                  doa.grup || "Doa & Dzikir"
                }}</span></span
              >
            </span>
            <span
              class="text-ramadan-teal text-lg transition-transform group-open:rotate-180"
              >⌄</span
            >
          </summary>
          <div class="px-4 pb-4 border-t border-slate-100">
            <p
              class="font-arabic text-right text-2xl leading-[2.2] text-ramadan-dark mt-3"
            >
              {{ doa.arab }}
            </p>
            <p class="text-xs text-ramadan-gold font-medium mt-3 italic">
              {{ doa.latin }}
            </p>
            <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">
              {{ doa.terjemah }}
            </p>
            <p
              v-if="doa.tentang"
              class="text-[11px] text-slate-400 mt-2 pt-2 border-t border-slate-100"
            >
              {{ doa.tentang }}
            </p>
          </div>
        </details>
      </template>

      <!-- Tab Info Kajian dengan Poster -->
      <template v-else>
        <div
          v-for="kajian in filteredKajians"
          :key="kajian.id"
          class="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100"
        >
          <div
            class="relative h-44 w-full cursor-pointer group"
            @click="selectedPoster = kajian"
          >
            <img
              :src="kajian.poster"
              :alt="kajian.judul"
              class="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
            ></div>
            <span
              class="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-ramadan-gold text-white shadow"
            >
              {{ kajian.kategori }}
            </span>
            <span
              class="absolute bottom-3 left-3 right-3 text-white text-xs font-semibold flex items-center gap-1"
            >
              🕒 {{ kajian.waktu }}
            </span>
          </div>

          <div class="p-4">
            <h3 class="text-sm font-bold text-ramadan-dark leading-snug">
              {{ kajian.judul }}
            </h3>
            <p class="text-xs text-slate-500 mt-1">
              Pemateri:
              <span class="font-semibold text-slate-700">{{
                kajian.pemateri
              }}</span>
            </p>
            <p
              class="text-xs text-ramadan-teal font-medium mt-2 flex items-center gap-1"
            >
              📍 {{ kajian.lokasi }}
            </p>
          </div>
        </div>
      </template>
    </div>

    <!-- Modal Preview Poster Kajian -->
    <div
      v-if="selectedPoster"
      @click="selectedPoster = null"
      class="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <div
        class="bg-white rounded-3xl overflow-hidden max-w-sm w-full shadow-2xl"
        @click.stop
      >
        <img
          :src="selectedPoster.poster"
          :alt="selectedPoster.judul"
          class="w-full max-h-[60vh] object-cover"
        />
        <div class="p-4">
          <h3 class="text-sm font-bold text-ramadan-dark">
            {{ selectedPoster.judul }}
          </h3>
          <p class="text-xs text-slate-600 mt-1">
            {{ selectedPoster.pemateri }} • {{ selectedPoster.waktu }}
          </p>
          <p class="text-xs text-ramadan-teal font-medium mt-1">
            📍 {{ selectedPoster.lokasi }}
          </p>
          <button
            @click="selectedPoster = null"
            class="mt-4 w-full py-2 rounded-full bg-ramadan-teal text-white text-xs font-semibold"
          >
            Tutup Poster
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import { api } from "../services/api";
import RamadanOrnaments from "../components/RamadanOrnaments.vue";
import SmartSearchBar from "../components/SmartSearchBar.vue";
import { fuzzyFilter } from "../services/fuzzySearch";

const route = useRoute();
const activeTab = ref(route.query.tab === "kajian" ? "kajian" : "doa");
const doas = ref([]);
const loadingDoa = ref(false);
const selectedGroup = ref("Semua");
const selectedPoster = ref(null);
const doaError = ref("");

watch(activeTab, () => {
  searchQuery.value = "";
});

const groups = computed(() => {
  const unique = new Set(doas.value.map((d) => d.grup).filter(Boolean));
  return ["Semua", ...Array.from(unique)];
});

const searchQuery = ref("");

const activeList = computed(() =>
  activeTab.value === "doa" ? doas.value : kajians.value,
);

const filteredDoas = computed(() => {
  const byGroup =
    selectedGroup.value === "Semua"
      ? doas.value
      : doas.value.filter((d) => d.grup === selectedGroup.value);

  if (!searchQuery.value.trim()) return byGroup;
  return fuzzyFilter(
    byGroup,
    searchQuery.value,
    (d) => `${d.judul || ""} ${d.grup || ""} ${d.terjemah || ""}`,
  );
});

const filteredKajians = computed(() => {
  if (!searchQuery.value.trim()) return kajians.value;
  return fuzzyFilter(
    kajians.value,
    searchQuery.value,
    (k) =>
      `${k.judul || ""} ${k.pemateri || ""} ${k.lokasi || ""} ${k.kategori || ""}`,
  );
});

function onSelectItem(item) {
  searchQuery.value = item.judul || "";
  if (activeTab.value === "kajian") {
    selectedPoster.value = item;
  }
}

const kajians = ref([
  {
    id: 1,
    kategori: "FIQIH RAMADHAN",
    judul: "Kajian Jelang Berbuka: Fiqih Puasa Praktis",
    pemateri: "Ustadz Ahmad Fauzi",
    waktu: "Setiap Jumat • 16:30 WIB",
    lokasi: "Masjid Agung Ar-Raudhah, Kraksaan",
    poster:
      "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    kategori: "TADABBUR",
    judul: "Tadabbur Al-Quran & Tazkiyatun Nafs",
    pemateri: "Ustadz H. Abdurrahman",
    waktu: "Ahad Subuh • 05:00 WIB",
    lokasi: "Masjid Al-Ikhlas, Probolinggo",
    poster:
      "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    kategori: "KULTUM TARAWIH",
    judul: "Meraih Keberkahan Malam Lailatul Qadar",
    pemateri: "Ustadz M. Ridwan",
    waktu: "Malam 21 Ramadhan • 19:30 WIB",
    lokasi: "Masjid Baiturrahman",
    poster:
      "https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=800&q=80",
  },
]);

onMounted(async () => {
  loadingDoa.value = true;
  doaError.value = "";
  try {
    doas.value = await api.getDoas();
  } catch (error) {
    doaError.value = error.message || "Doa gagal dimuat.";
  } finally {
    loadingDoa.value = false;
  }
});
</script>

<style scoped>
.menu-page > header.ramadan-themed-header {
  position: sticky !important;
  top: 0 !important;
  z-index: 30 !important;
}
</style>
