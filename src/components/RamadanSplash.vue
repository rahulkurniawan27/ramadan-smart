<template>
  <Transition name="splash-fade">
    <div v-if="visible" class="ramadan-splash" role="status" aria-live="polite">
      <!-- Lentera Kiri & Kanan -->
      <div class="splash-ornaments" aria-hidden="true">
        <svg class="splash-lantern sl-left" viewBox="0 0 36 90" fill="none">
          <line
            x1="18"
            y1="0"
            x2="18"
            y2="34"
            stroke="#f0cf7b"
            stroke-width="1.3"
            opacity="0.7"
          />
          <path d="M11 34h14l-2.5-6h-9L11 34z" fill="#c9a14a" />
          <path
            d="M10 34h16l2.5 15-4.5 18H12L7.5 49 10 34z"
            stroke="#f0cf7b"
            stroke-width="1.5"
            fill="rgba(201,161,74,0.2)"
          />
          <circle cx="18" cy="49" r="5" fill="#fef3c7" opacity="0.9" />
          <path d="M12 67h12l-2.5 5h-7L12 67z" fill="#c9a14a" />
        </svg>

        <svg class="splash-lantern sl-right" viewBox="0 0 36 74" fill="none">
          <line
            x1="18"
            y1="0"
            x2="18"
            y2="20"
            stroke="#f0cf7b"
            stroke-width="1.3"
            opacity="0.7"
          />
          <path d="M11 20h14l-2.5-5h-9L11 20z" fill="#c9a14a" />
          <path
            d="M10 20h16l2.5 14-4.5 16H12L7.5 34 10 20z"
            stroke="#f0cf7b"
            stroke-width="1.5"
            fill="rgba(201,161,74,0.2)"
          />
          <circle cx="18" cy="34" r="4.5" fill="#fef3c7" opacity="0.9" />
          <path d="M12 50h12l-2.5 4h-7L12 50z" fill="#c9a14a" />
        </svg>

        <span class="splash-star ss-1">✦</span>
        <span class="splash-star ss-2">✧</span>
        <span class="splash-star ss-3">✦</span>
        <span class="splash-star ss-4">✧</span>
      </div>

      <!-- Konten Tengah: Logo, Sabit, & Judul -->
      <div class="splash-center">
        <div class="splash-emblem">
          <div class="emblem-halo"></div>
          <svg class="emblem-crescent" viewBox="0 0 96 96" fill="none">
            <circle
              cx="48"
              cy="48"
              r="42"
              stroke="rgba(243,210,122,0.22)"
              stroke-width="1"
              stroke-dasharray="4 4"
            />
            <path
              d="M58 20a28 28 0 1 0 22 45 22 22 0 1 1-22-45z"
              fill="url(#splashGold)"
            />
            <text x="64" y="34" fill="#fef3c7" font-size="13">✦</text>
            <defs>
              <linearGradient id="splashGold" x1="20" y1="20" x2="80" y2="80">
                <stop offset="0%" stop-color="#fde68a" />
                <stop offset="100%" stop-color="#c9a14a" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <h1 class="splash-title">RAMADAN SMART</h1>
        <p class="splash-subtitle">Sahabat Ibadah Harian</p>

        <!-- Progress bar emas halus -->
        <div class="splash-loader" aria-hidden="true">
          <div class="splash-loader-bar"></div>
        </div>
        <span class="splash-hint">Menyiapkan jadwal & ruang ibadah...</span>
      </div>

      <!-- Siluet Kubah & Menara Masjid di Bawah -->
      <svg
        class="splash-mosque"
        viewBox="0 0 400 110"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 110V82h26V52l7-14 7 14v30h24V68c0-22 18-38 38-38s38 16 38 38v14h22V44l8-16 8 16v38h24c0-32 28-54 58-54s58 22 58 54h24V56l7-14 7 14v26h26v28H0z"
          fill="rgba(201, 161, 74, 0.1)"
        />
      </svg>
    </div>
  </Transition>
</template>

<script setup>
defineProps({
  visible: {
    type: Boolean,
    default: true,
  },
});
</script>

<style scoped>
.ramadan-splash {
  position: absolute; /* ubah dari fixed ke absolute agar pas di .app-frame */
  inset: 0;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: inherit;
  padding-top: env(safe-area-inset-top);
  padding-bottom: env(safe-area-inset-bottom);
  background:
    radial-gradient(
      circle at 50% 35%,
      rgba(201, 161, 74, 0.22),
      transparent 52%
    ),
    repeating-linear-gradient(
      45deg,
      rgba(255, 255, 255, 0.02) 0px,
      rgba(255, 255, 255, 0.02) 1px,
      transparent 1px,
      transparent 16px
    ),
    linear-gradient(170deg, #0b5a4e 0%, #093b35 55%, #051f1d 100%);
  color: #ffffff;
}

.splash-ornaments {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.splash-lantern {
  position: absolute;
  top: 0;
  transform-origin: top center;
  animation: splashSway 4s ease-in-out infinite;
}

.sl-left {
  width: 34px;
  left: 16%;
}

.sl-right {
  width: 28px;
  right: 16%;
  animation-delay: -1.5s;
  animation-duration: 3.5s;
}

.splash-star {
  position: absolute;
  color: #f3d27a;
  animation: splashTwinkle 2.6s ease-in-out infinite;
}

.ss-1 {
  top: 18%;
  left: 28%;
  font-size: 13px;
}
.ss-2 {
  top: 24%;
  right: 26%;
  font-size: 10px;
  animation-delay: 0.7s;
}
.ss-3 {
  top: 40%;
  left: 14%;
  font-size: 11px;
  animation-delay: 1.3s;
}
.ss-4 {
  top: 38%;
  right: 14%;
  font-size: 12px;
  animation-delay: 1.9s;
}

.splash-center {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 0 24px;
}

.splash-emblem {
  position: relative;
  width: 112px;
  height: 112px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.emblem-halo {
  position: absolute;
  inset: 10px;
  border-radius: 999px;
  background: radial-gradient(
    circle,
    rgba(243, 210, 122, 0.35),
    transparent 70%
  );
  filter: blur(12px);
  animation: haloPulse 2.4s ease-in-out infinite;
}

.emblem-crescent {
  width: 96px;
  height: 96px;
  position: relative;
  z-index: 1;
}

.splash-title {
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 0.16em;
  color: #fef3c7;
  margin: 0;
}

.splash-subtitle {
  font-size: 12px;
  color: rgba(204, 251, 241, 0.8);
  margin: 6px 0 24px;
  letter-spacing: 0.04em;
}

.splash-loader {
  width: 164px;
  height: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
}

.splash-loader-bar {
  width: 45%;
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #c9a14a, #fde68a, #c9a14a);
  animation: loaderSlide 1.3s ease-in-out infinite;
}

.splash-hint {
  margin-top: 10px;
  font-size: 11px;
  color: rgba(204, 251, 241, 0.65);
}

.splash-mosque {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 110px;
  pointer-events: none;
}

@keyframes splashSway {
  0%,
  100% {
    transform: rotate(-3.5deg);
  }
  50% {
    transform: rotate(3.5deg);
  }
}

@keyframes splashTwinkle {
  0%,
  100% {
    opacity: 0.25;
    transform: scale(0.85);
  }
  50% {
    opacity: 0.9;
    transform: scale(1.2);
  }
}

@keyframes haloPulse {
  0%,
  100% {
    opacity: 0.5;
    transform: scale(0.95);
  }
  50% {
    opacity: 1;
    transform: scale(1.08);
  }
}

@keyframes loaderSlide {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(260%);
  }
}

.splash-fade-leave-active {
  transition: opacity 0.45s ease;
}
.splash-fade-leave-to {
  opacity: 0;
}
</style>
