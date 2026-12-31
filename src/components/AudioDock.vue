<template>
  <Transition name="audio-dock">
    <section v-if="track" class="audio-dock" aria-label="Pemutar audio">
      <div class="audio-dock-top">
        <div class="audio-dock-art">
          <Radio v-if="track.kind === 'radio'" />
          <BookOpen v-else />
        </div>
        <div class="audio-dock-meta">
          <p class="audio-dock-kicker">
            {{
              track.kind === "radio" ? "RADIO & KULTUM" : "MUROTTAL AL-QURAN"
            }}
          </p>
          <p class="audio-dock-title">
            {{ track.title }}
          </p>
          <p class="audio-dock-subtitle">
            {{ track.subtitle || "Ramadan Smart Audio" }}
          </p>
        </div>
        <button
          class="audio-dock-close"
          type="button"
          aria-label="Tutup pemutar"
          @click="close"
        >
          ×
        </button>
      </div>

      <audio
        ref="audio"
        :src="track.src"
        controls
        autoplay
        playsinline
        preload="auto"
        @error="
          error =
            'Audio tidak dapat diputar. Periksa koneksi atau pilih sumber lain.'
        "
        @playing="error = ''"
      ></audio>

      <p v-if="error" class="audio-dock-error">{{ error }}</p>
    </section>
  </Transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from "vue";
import { Radio, BookOpen } from "lucide-vue-next";

const track = ref(null);
const audio = ref(null);
const error = ref("");

async function onPlayRequest(event) {
  const detail = event.detail || {};
  if (!detail.src) return;

  track.value = { ...detail };
  error.value = "";

  await nextTick();

  if (audio.value) {
    try {
      audio.value.pause();
      audio.value.src = detail.src;
      audio.value.load();
      await audio.value.play();
    } catch (err) {
      console.warn("Autoplay diblokir atau stream gagal:", err);
      error.value =
        "Klik tombol Play pada pemutar jika audio belum otomatis berjalan.";
    }
  }
}

function close() {
  audio.value?.pause();
  track.value = null;
  error.value = "";
}

onMounted(() => window.addEventListener("ramadan:play-audio", onPlayRequest));
onUnmounted(() =>
  window.removeEventListener("ramadan:play-audio", onPlayRequest),
);
</script>
