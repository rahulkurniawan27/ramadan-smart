<template>
  <div
    class="ramadan-orn-layer"
    :class="`variant-${variant}`"
    aria-hidden="true"
  >
    <!-- Lentera Kiri -->
    <svg class="orn-lantern orn-lantern-a" viewBox="0 0 32 72" fill="none">
      <line
        x1="16"
        y1="0"
        x2="16"
        y2="24"
        stroke="#f0cf7b"
        stroke-width="1.2"
        opacity="0.7"
      />
      <path d="M10 24h12l-2-5h-8l-2 5z" fill="#c9a14a" />
      <path
        d="M9 24h14l2 12-4 14H11L7 36l2-12z"
        stroke="#f0cf7b"
        stroke-width="1.4"
        fill="rgba(201,161,74,0.22)"
      />
      <circle cx="16" cy="36" r="4" fill="#fef3c7" opacity="0.85" />
      <path d="M11 50h10l-2 4h-6l-2-4z" fill="#c9a14a" />
    </svg>

    <!-- Lentera Kanan -->
    <svg class="orn-lantern orn-lantern-b" viewBox="0 0 32 58" fill="none">
      <line
        x1="16"
        y1="0"
        x2="16"
        y2="14"
        stroke="#f0cf7b"
        stroke-width="1.2"
        opacity="0.7"
      />
      <path d="M10 14h12l-2-4h-8l-2 4z" fill="#c9a14a" />
      <path
        d="M9 14h14l2 10-4 12H11L7 24l2-10z"
        stroke="#f0cf7b"
        stroke-width="1.4"
        fill="rgba(201,161,74,0.22)"
      />
      <circle cx="16" cy="24" r="3.5" fill="#fef3c7" opacity="0.85" />
      <path d="M11 36h10l-2 4h-6l-2-4z" fill="#c9a14a" />
    </svg>

    <!-- Sabit & Siluet Kubah Halus (opsional untuk variant page/header) -->
    <svg
      v-if="variant === 'header'"
      class="orn-crescent"
      viewBox="0 0 80 80"
      fill="none"
    >
      <path
        d="M52 14a26 26 0 1 0 20 42 20 20 0 1 1-20-42z"
        fill="rgba(243, 210, 122, 0.14)"
      />
    </svg>

    <!-- Bintang-bintang berkelip -->
    <span class="orn-star s1">✦</span>
    <span class="orn-star s2">✧</span>
    <span class="orn-star s3">✦</span>
  </div>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: "header", // "header" | "card"
  },
});
</script>

<style scoped>
.ramadan-orn-layer {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
  border-radius: inherit;
}

.orn-lantern {
  position: absolute;
  top: 0;
  transform-origin: top center;
  animation: ornSway 4.2s ease-in-out infinite;
}

.orn-lantern-a {
  width: 22px;
  right: 68px;
}

.orn-lantern-b {
  width: 17px;
  right: 46px;
  animation-delay: -1.6s;
  animation-duration: 3.6s;
}

.variant-card .orn-lantern-a {
  width: 18px;
  right: 34px;
  opacity: 0.8;
}

.variant-card .orn-lantern-b {
  width: 14px;
  right: 16px;
  opacity: 0.75;
}

.orn-crescent {
  position: absolute;
  top: -10px;
  right: -12px;
  width: 82px;
  height: 82px;
}

.orn-star {
  position: absolute;
  color: #f3d27a;
  opacity: 0.48;
  animation: ornTwinkle 2.8s ease-in-out infinite;
}

.s1 {
  top: 14px;
  right: 102px;
  font-size: 10px;
}

.s2 {
  top: 32px;
  right: 122px;
  font-size: 8px;
  animation-delay: 0.9s;
}

.s3 {
  top: 18px;
  left: 48%;
  font-size: 9px;
  animation-delay: 1.5s;
}

@keyframes ornSway {
  0%,
  100% {
    transform: rotate(-3deg);
  }
  50% {
    transform: rotate(3deg);
  }
}

@keyframes ornTwinkle {
  0%,
  100% {
    opacity: 0.25;
    transform: scale(0.9);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.15);
  }
}
</style>
