<template>
  <div class="min-h-full bg-ramadan-bg pb-6">
    <header
      class="ramadan-themed-header text-white px-5 pt-6 pb-8 rounded-b-[28px]"
    >
      <RamadanOrnaments variant="header" />
      <h1 class="text-lg font-bold tracking-tight">
        Kalender & Riwayat Aktivitas
      </h1>
      <p class="text-xs text-teal-100/80 mt-0.5">
        Rekap jurnal, tadarus, dan bacaan Al-Qur'an
      </p>
    </header>
    <div class="p-5 space-y-4">
      <section
        class="bg-white rounded-3xl p-4 shadow-sm border border-slate-100"
      >
        <div class="flex items-center justify-between gap-2 mb-3">
          <h2 class="text-sm font-bold text-slate-800">Semua Riwayat</h2>
          <div class="flex items-center gap-2">
            <span class="text-xs font-semibold text-ramadan-teal"
              >{{ days.length }} Hari</span
            ><button
              v-if="days.length"
              @click="exportHistory"
              class="rounded-full bg-ramadan-teal px-3 py-1.5 text-[10px] font-semibold text-white"
            >
              Ekspor CSV
            </button>
          </div>
        </div>
        <div
          v-if="!days.length"
          class="text-center py-8 text-xs text-slate-400"
        >
          Belum ada riwayat aktivitas. Mulai isi jurnal atau membaca Al-Qur'an!
        </div>
        <div v-else class="space-y-4">
          <article
            v-for="day in days"
            :key="day.date"
            class="rounded-2xl border border-slate-100 overflow-hidden"
          >
            <div
              class="p-3 bg-slate-50 flex items-center justify-between gap-2"
            >
              <div>
                <p class="text-xs font-bold text-ramadan-dark">
                  {{ formatDate(day.date) }}
                </p>
                <p class="text-[10px] text-slate-500 mt-0.5">
                  {{ day.activities.length }} aktivitas tercatat
                </p>
              </div>
              <span
                class="px-3 py-1 rounded-full bg-ramadan-teal text-white text-xs font-bold"
                >{{ day.journal?.completedCount || 0 }}/{{
                  day.journal?.total || 0
                }}</span
              >
            </div>
            <div class="p-3 space-y-2">
              <p v-if="day.journal?.notes" class="text-[11px] text-slate-600">
                Catatan: {{ day.journal.notes }}
              </p>
              <div
                v-for="activity in day.activities"
                :key="activity.id"
                class="flex items-start gap-2 text-[11px] text-slate-600"
              >
                <span
                  class="w-6 h-6 shrink-0 rounded-lg bg-amber-50 text-ramadan-gold flex items-center justify-center"
                  >{{ activity.type === "tadarus" ? "📖" : "☪" }}</span
                ><span
                  ><strong class="text-ramadan-dark">{{
                    activity.title ||
                    (activity.type === "tadarus"
                      ? "Tadarus Al-Quran"
                      : "Membaca Al-Quran")
                  }}</strong
                  ><span class="block mt-0.5">{{
                    activity.type === "tadarus"
                      ? `${activity.pages} halaman${activity.note ? ` • ${activity.note}` : ""}`
                      : `Surat ${activity.surahName || ""}`
                  }}</span
                  ><span class="block text-[9px] text-slate-400">{{
                    formatTime(activity.timestamp)
                  }}</span></span
                >
              </div>
              <p
                v-if="!day.activities.length && !day.journal?.notes"
                class="text-[10px] text-slate-400"
              >
                Tidak ada detail aktivitas tambahan.
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import RamadanOrnaments from "../components/RamadanOrnaments.vue";
import { readActivities, readJournal } from "../services/activity";
const journals = readJournal();
const activities = readActivities();
const days = computed(() => {
  const keys = new Set([
    ...Object.keys(journals),
    ...activities.map((a) => a.date),
  ]);
  return [...keys]
    .sort((a, b) => b.localeCompare(a))
    .map((date) => ({
      date,
      journal: journals[date] || null,
      activities: activities.filter((a) => a.date === date),
    }));
});
const formatDate = (value) =>
  new Date(`${value}T00:00:00`).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
const formatTime = (value) =>
  value
    ? new Date(value).toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";
function exportHistory() {
  const rows = [
    ["Tanggal", "Jenis Aktivitas", "Detail", "Catatan"],
    ...days.value.flatMap((day) => [
      ...(day.journal
        ? [
            [
              day.date,
              "Jurnal",
              `${day.journal.completedCount || 0}/${day.journal.total || 0}`,
              day.journal.notes || "",
            ],
          ]
        : []),
      ...day.activities.map((a) => [
        day.date,
        a.type,
        a.type === "tadarus"
          ? `${a.pages} halaman`
          : `Surat ${a.surahName || ""}`,
        a.note || "",
      ]),
    ]),
  ];
  const csv =
    "\uFEFF" +
    rows
      .map((row) =>
        row
          .map((value) => `"${String(value).replaceAll('"', '""')}"`)
          .join(","),
      )
      .join("\r\n");
  const url = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "riwayat-ibadah-ramadan.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
</script>
