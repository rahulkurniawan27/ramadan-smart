<template>
  <div class="home-page min-h-full pb-6 bg-ramadan-bg overflow-x-hidden">
    <!-- Pop-up Izin Notifikasi & Lokasi (sekali di awal membuka aplikasi) -->
    <div
      v-if="permissionPromptOpen"
      class="fixed inset-0 bg-black/55 backdrop-blur-sm z-[85] flex items-center justify-center p-5"
    >
      <div
        class="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl text-center"
      >
        <div
          class="w-12 h-12 rounded-2xl bg-ramadan-teal/10 text-ramadan-teal mx-auto flex items-center justify-center mb-3"
        >
          <Bell class="w-6 h-6" />
        </div>
        <h3 class="text-base font-bold text-ramadan-dark">
          Aktifkan Notifikasi & Lokasi
        </h3>
        <p class="text-xs text-slate-500 mt-2 leading-relaxed">
          Izinkan kedua akses ini agar Ramadan Smart bekerja optimal:
        </p>

        <div class="mt-4 space-y-2 text-left">
          <div class="flex items-start gap-2.5 rounded-2xl bg-teal-50 p-3">
            <Bell class="w-4 h-4 text-ramadan-teal shrink-0 mt-0.5" />
            <div>
              <p class="text-xs font-bold text-ramadan-dark">Notifikasi</p>
              <p class="text-[11px] text-slate-600">
                Pengingat otomatis waktu sholat, sahur, imsak, dan berbuka
                puasa.
              </p>
            </div>
          </div>
          <div class="flex items-start gap-2.5 rounded-2xl bg-amber-50 p-3">
            <MapPin class="w-4 h-4 text-ramadan-gold shrink-0 mt-0.5" />
            <div>
              <p class="text-xs font-bold text-ramadan-dark">Lokasi (GPS)</p>
              <p class="text-[11px] text-slate-600">
                Menyesuaikan jadwal sholat, imsak, berbuka, radio daerah, dan
                pencarian masjid/musholla terdekat.
              </p>
            </div>
          </div>
        </div>

        <div class="flex gap-2 mt-5">
          <button
            @click="dismissPermissionPrompt"
            class="flex-1 py-2.5 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold"
          >
            Nanti saja
          </button>
          <button
            @click="acceptPermissionPrompt"
            class="flex-1 py-2.5 rounded-full bg-ramadan-teal text-white text-xs font-semibold"
          >
            Izinkan
          </button>
        </div>
      </div>
    </div>

    <!-- Kontainer Layar Pertama: Header s.d. Grid Fitur (pas di atas Bottom Menu) -->
    <div class="above-fold flex flex-col justify-between pb-3">
      <div>
        <header
          class="home-header w-full text-white pt-5 pb-16 px-4 rounded-b-[32px] relative z-0"
        >
          <!-- Ornamen Ramadan: Lentera (Fanous) & Bintang -->
          <div class="ramadan-ornaments" aria-hidden="true">
            <svg class="lantern lantern-left" viewBox="0 0 32 72" fill="none">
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

            <svg class="lantern lantern-right" viewBox="0 0 32 58" fill="none">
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

            <span class="star-dot star-1">✦</span>
            <span class="star-dot star-2">✧</span>
            <span class="star-dot star-3">✦</span>
          </div>

          <div class="relative z-10 flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <div
                class="w-11 h-11 shrink-0 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20"
              >
                <img
                  src="/ramadan-mark.svg"
                  alt="Ramadan Smart"
                  class="w-7 h-7 object-contain"
                />
              </div>
              <div class="min-w-0">
                <h1 class="text-lg font-bold tracking-tight leading-tight">
                  Assalamu Alaikum!
                </h1>
                <p
                  class="text-[11px] text-teal-100/90 leading-snug whitespace-nowrap truncate"
                >
                  RAMADAN SMART • Sahabat Ibadah Harian
                </p>
                <p class="mt-0.5 text-[9px] text-teal-100/60">
                  Pendamping ibadah setiap hari
                </p>
              </div>
            </div>
            <button
              @click="notificationOpen = true"
              aria-label="Buka notifikasi"
              class="w-10 h-10 shrink-0 rounded-full bg-white/10 flex items-center justify-center relative"
            >
              <Bell class="w-5 h-5 text-white" />
              <span
                v-if="unreadCount"
                class="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 bg-ramadan-gold text-ramadan-dark text-[9px] font-bold rounded-full flex items-center justify-center"
              >
                {{ unreadCount }}
              </span>
            </button>
          </div>
        </header>

        <div class="px-4 -mt-12 space-y-3 relative z-10">
          <!-- Ringkasan Ibadah (Line Chart + Kartu Statistik #1 #2 #3) -->
          <section class="grid grid-cols-12 gap-3">
            <!-- Kartu Kiri: Line Chart 7 Hari -->
            <div
              class="summary-main-card col-span-8 min-h-[200px] text-white rounded-3xl p-4 shadow-lg flex flex-col justify-between relative overflow-hidden"
            >
              <div class="summary-glow" aria-hidden="true"></div>

              <div class="relative z-10 flex items-start justify-between gap-2">
                <div>
                  <h2 class="text-sm font-bold tracking-tight">
                    Ringkasan Ibadah
                  </h2>
                  <p class="text-[10px] text-teal-200/75 mt-0.5">
                    Progres 7 hari terakhir
                  </p>
                </div>
                <span
                  class="px-2 py-0.5 rounded-full bg-ramadan-gold/15 border border-ramadan-gold/30 text-[10px] font-bold text-ramadan-gold tabular-nums"
                >
                  {{ todayProgress }}%
                </span>
              </div>

              <!-- SVG Area Line Chart -->
              <div class="relative z-10 mt-2">
                <svg
                  viewBox="0 0 210 74"
                  class="w-full h-[76px] overflow-visible"
                  role="img"
                  aria-label="Grafik progres ibadah 7 hari terakhir"
                >
                  <defs>
                    <linearGradient
                      id="ibadahAreaGrad"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stop-color="#c9a14a"
                        stop-opacity="0.42"
                      />
                      <stop
                        offset="100%"
                        stop-color="#c9a14a"
                        stop-opacity="0.02"
                      />
                    </linearGradient>
                  </defs>

                  <line
                    x1="8"
                    y1="12"
                    x2="202"
                    y2="12"
                    stroke="rgba(255,255,255,0.08)"
                    stroke-dasharray="3 3"
                  />
                  <line
                    x1="8"
                    y1="36"
                    x2="202"
                    y2="36"
                    stroke="rgba(255,255,255,0.08)"
                    stroke-dasharray="3 3"
                  />
                  <line
                    x1="8"
                    y1="60"
                    x2="202"
                    y2="60"
                    stroke="rgba(255,255,255,0.14)"
                  />

                  <path
                    :d="lineChartData.areaPath"
                    fill="url(#ibadahAreaGrad)"
                  />

                  <path
                    :d="lineChartData.linePath"
                    fill="none"
                    stroke="#c9a14a"
                    stroke-width="2.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />

                  <g v-for="(pt, idx) in lineChartData.points" :key="pt.key">
                    <circle
                      v-if="idx === lineChartData.points.length - 1"
                      :cx="pt.x"
                      :cy="pt.y"
                      r="7"
                      fill="rgba(201,161,74,0.28)"
                    />
                    <circle
                      :cx="pt.x"
                      :cy="pt.y"
                      :r="idx === lineChartData.points.length - 1 ? 4 : 3"
                      :fill="pt.value > 0 ? '#c9a14a' : '#0b3b37'"
                      :stroke="pt.value > 0 ? '#fef3c7' : '#94a3b8'"
                      stroke-width="1.6"
                    />
                  </g>
                </svg>

                <div class="grid grid-cols-7 text-center mt-0.5">
                  <span
                    v-for="(day, idx) in weeklyStats"
                    :key="day.key"
                    class="text-[9px] tracking-wide"
                    :class="
                      idx === weeklyStats.length - 1
                        ? 'text-ramadan-gold font-bold'
                        : 'text-teal-200/60'
                    "
                  >
                    {{ day.label }}
                  </span>
                </div>
              </div>

              <button
                @click="$router.push('/journal')"
                class="relative z-10 mt-3 bg-white text-ramadan-dark text-xs font-bold py-2 px-3 rounded-full flex items-center justify-between shadow-sm active:scale-[0.98] transition"
              >
                <span>Isi Jurnal Harian</span>
                <span
                  class="w-5 h-5 rounded-full bg-ramadan-teal text-white flex items-center justify-center"
                >
                  <ArrowRight class="w-3 h-3" />
                </span>
              </button>
            </div>

            <!-- Kartu Kanan: Statistik #1 #2 #3 -->
            <div
              class="summary-side-card col-span-4 min-h-[200px] text-white rounded-3xl p-3 shadow-lg flex flex-col justify-between text-center"
            >
              <div class="stat-item">
                <span class="stat-badge">#1</span>
                <p class="stat-label">Tadarus</p>
                <strong class="stat-val">{{ tadarusToday }} Hal</strong>
              </div>
              <div class="stat-divider"></div>
              <div class="stat-item">
                <span class="stat-badge">#2</span>
                <p class="stat-label">Sholat 5W</p>
                <strong class="stat-val">{{ sholatCount }}/5</strong>
              </div>
              <div class="stat-divider"></div>
              <div class="stat-item">
                <span class="stat-badge">#3</span>
                <p class="stat-label">Dzikir</p>
                <strong class="stat-val">{{ dzikirCount }}/2</strong>
              </div>
            </div>
          </section>

          <!-- Countdown menuju Ramadan -->
          <section
            v-if="!isRamadan"
            class="countdown-panel rounded-3xl p-3.5 text-white shadow-lg overflow-hidden"
          >
            <svg
              class="countdown-ornament"
              viewBox="0 0 120 120"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M78 18a36 36 0 1 0 28 58 28 28 0 1 1-28-58z"
                fill="rgba(201, 161, 74, 0.1)"
              />
              <text
                x="86"
                y="34"
                fill="rgba(243, 210, 122, 0.28)"
                font-size="14"
              >
                ✦
              </text>
              <text
                x="20"
                y="28"
                fill="rgba(243, 210, 122, 0.2)"
                font-size="10"
              >
                ✧
              </text>
            </svg>
            <div class="flex items-center justify-between gap-2">
              <div>
                <p
                  class="text-[10px] uppercase tracking-[.18em] text-teal-100/80"
                >
                  Menuju Ramadan 1448 H
                </p>
                <h2 class="text-sm font-bold mt-1">
                  Persiapkan hati dan amal terbaik
                </h2>
              </div>
              <MoonStar class="w-7 h-7 text-ramadan-gold shrink-0" />
            </div>
            <div class="grid grid-cols-4 gap-2 mt-2.5 text-center">
              <div
                v-for="unit in countdownUnits"
                :key="unit.label"
                class="rounded-2xl bg-white/10 py-2"
              >
                <strong class="block text-xl font-bold tabular-nums">{{
                  unit.value
                }}</strong>
                <span class="text-[9px] text-teal-100">{{ unit.label }}</span>
              </div>
            </div>
            <p class="text-[9px] text-teal-100/70 mt-3">
              Tanggal awal Ramadan mengikuti estimasi dan dapat berubah sesuai
              keputusan resmi.
            </p>
          </section>

          <!-- Parallax Banner Ramadan -->
          <section
            v-else
            class="ramadan-banner rounded-3xl overflow-hidden shadow-lg relative"
            aria-label="Banner Ramadan"
          >
            <div
              class="ramadan-banner-track"
              :style="{
                transform: `translateX(-${bannerIndex * 100}%)`,
              }"
            >
              <article
                v-for="banner in ramadanBanners"
                :key="banner.image"
                class="ramadan-banner-slide relative"
              >
                <img
                  :src="banner.image"
                  :alt="banner.alt"
                  class="ramadan-banner-img"
                  :style="{
                    transform: `translateY(${parallaxOffset}px) scale(1.08)`,
                  }"
                />
              </article>
            </div>
            <div class="ramadan-banner-dots">
              <button
                v-for="(_, i) in ramadanBanners"
                :key="i"
                type="button"
                :aria-label="`Tampilkan banner ${i + 1}`"
                :class="{ active: bannerIndex === i }"
                @click="bannerIndex = i"
              ></button>
            </div>
          </section>
        </div>
      </div>

      <!-- Grid Fitur (dikunci 3 kolom x 2 baris, pas di atas Bottom Menu) -->
      <section class="quick-actions px-4 mt-3" aria-label="Fitur Ramadan Smart">
        <button @click="showModal('hadits')" class="quick-action">
          <span class="quick-icon bg-emerald-50 text-emerald-700"
            ><Sparkles class="w-4 h-4"
          /></span>
          <span class="quick-title">Hadits</span>
        </button>
        <button @click="$router.push('/menu?tab=doa')" class="quick-action">
          <span class="quick-icon bg-amber-50 text-amber-700"
            ><HandHeart class="w-4 h-4"
          /></span>
          <span class="quick-title">Doa</span>
        </button>
        <button @click="openKultum" class="quick-action">
          <span class="quick-icon bg-sky-50 text-sky-700"
            ><Radio class="w-4 h-4"
          /></span>
          <span class="quick-title">Kultum</span>
        </button>
        <button @click="$router.push('/menu?tab=kajian')" class="quick-action">
          <span class="quick-icon bg-teal-50 text-teal-700"
            ><CalendarDays class="w-4 h-4"
          /></span>
          <span class="quick-title">Kajian</span>
        </button>
        <button @click="$router.push('/mosque')" class="quick-action">
          <span class="quick-icon bg-rose-50 text-rose-700"
            ><MapPin class="w-4 h-4"
          /></span>
          <span class="quick-title">Masjid</span>
        </button>
        <button @click="activeModal = 'about'" class="quick-action">
          <span class="quick-icon bg-slate-100 text-slate-700"
            ><Info class="w-4 h-4"
          /></span>
          <span class="quick-title">Tentang</span>
        </button>
      </section>
    </div>

    <!-- Card Jadwal Sholat & Imsakiyah (di bawah fold, muncul saat di-scroll) -->
    <div class="px-4 mt-4 relative z-10">
      <section
        class="prayer-hero-card rounded-3xl p-4 text-white shadow-xl relative overflow-hidden"
      >
        <div class="prayer-glow prayer-glow-1" aria-hidden="true"></div>
        <div class="prayer-glow prayer-glow-2" aria-hidden="true"></div>
        <div class="prayer-arch-line" aria-hidden="true"></div>

        <svg
          class="mosque-silhouette"
          viewBox="0 0 280 90"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 90V70h18V48l5-10 5 10v22h18V60c0-18 14-30 28-30s28 12 28 30v10h16V38l6-12 6 12v32h18c0-26 22-44 48-44s48 18 48 44h18V46l5-10 5 10v24h18v20H0z"
            fill="rgba(201, 161, 74, 0.08)"
          />
          <circle cx="188" cy="20" r="2.2" fill="rgba(243, 210, 122, 0.35)" />
        </svg>

        <div class="relative z-10 flex items-center justify-between gap-2">
          <label
            class="city-pill flex items-center gap-1.5 px-2.5 py-1.5 rounded-full cursor-pointer"
          >
            <MapPin class="w-3.5 h-3.5 text-ramadan-gold shrink-0" />
            <select
              v-model="selectedCityId"
              @change="fetchJadwal"
              class="bg-transparent text-[11px] font-semibold focus:outline-none text-white cursor-pointer pr-1"
            >
              <option class="text-slate-800" value="1618">
                Kab. Probolinggo
              </option>
              <option class="text-slate-800" value="1301">Kota Jakarta</option>
              <option class="text-slate-800" value="1638">Kota Surabaya</option>
              <option class="text-slate-800" value="1219">Kota Bandung</option>
              <option class="text-slate-800" value="1434">
                Kota Yogyakarta
              </option>
            </select>
          </label>

          <div
            class="imsak-pill flex items-center gap-1.5 px-2.5 py-1 rounded-full"
          >
            <span
              class="w-1.5 h-1.5 rounded-full bg-ramadan-gold animate-pulse"
            ></span>
            <span class="text-[10px] text-amber-100 font-medium">Imsak</span>
            <strong
              class="text-[11px] text-ramadan-gold font-bold tabular-nums"
            >
              {{ todaySchedule.imsak }}
            </strong>
          </div>
        </div>

        <div
          class="relative z-10 mt-4 flex items-end justify-between gap-3 pb-3.5 border-b border-white/10"
        >
          <div class="min-w-0">
            <p
              class="text-[10px] uppercase tracking-[0.16em] text-teal-200/80 font-semibold"
            >
              Menuju {{ nextPrayer.label }}
            </p>
            <div class="flex items-baseline gap-2 mt-0.5">
              <strong
                class="text-2xl font-extrabold tracking-tight text-white tabular-nums"
              >
                {{ nextPrayer.countdown }}
              </strong>
              <span
                class="text-[11px] text-ramadan-gold font-semibold tabular-nums"
              >
                ({{ nextPrayer.time }})
              </span>
            </div>
            <p class="text-[10px] text-teal-100/75 mt-1 truncate">
              {{ formattedToday }}
            </p>
          </div>

          <div class="text-right shrink-0">
            <span
              class="block text-[9px] uppercase tracking-wider text-teal-200/65"
            >
              Waktu Lokal
            </span>
            <span
              class="font-mono text-sm font-bold text-ramadan-gold tabular-nums tracking-wide"
            >
              {{ formattedTime }}
            </span>
            <span class="text-[9px] text-teal-100/70 ml-0.5">WIB</span>
          </div>
        </div>

        <p
          v-if="scheduleError"
          class="relative z-10 mt-2 text-[10px] text-amber-200"
        >
          {{ scheduleError }}
        </p>

        <div class="relative z-10 grid grid-cols-5 gap-1.5 mt-3.5">
          <div
            v-for="item in prayerTimes"
            :key="item.label"
            class="prayer-slot rounded-2xl py-2.5 px-1 flex flex-col items-center transition-all"
            :class="{ 'is-next': item.label === nextPrayer.label }"
          >
            <component
              :is="item.icon"
              class="w-4 h-4 mb-1"
              :class="
                item.label === nextPrayer.label
                  ? 'text-ramadan-gold'
                  : 'text-teal-200/75'
              "
            />
            <span
              class="text-[10px] leading-tight"
              :class="
                item.label === nextPrayer.label
                  ? 'text-amber-100 font-bold'
                  : 'text-teal-100/80'
              "
            >
              {{ item.label }}
            </span>
            <span
              class="text-[11px] font-bold tabular-nums mt-0.5"
              :class="
                item.label === nextPrayer.label
                  ? 'text-ramadan-gold'
                  : 'text-white'
              "
            >
              {{ item.time }}
            </span>
          </div>
        </div>
      </section>
    </div>

    <!-- Modal Hadits harian -->
    <div
      v-if="activeModal === 'hadits'"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-[70] flex items-center justify-center p-5"
      @click.self="activeModal = null"
    >
      <div
        class="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl text-center"
      >
        <div
          class="w-12 h-12 rounded-2xl bg-ramadan-gold/15 text-ramadan-gold mx-auto flex items-center justify-center mb-3"
        >
          <Sparkles class="w-6 h-6" />
        </div>
        <h3 class="text-lg font-bold text-ramadan-dark mb-2">
          Hadits Hari Ini
        </h3>
        <p class="text-sm text-slate-600 italic leading-relaxed">
          “{{ dailyHadith.text }}”
        </p>
        <p class="text-xs font-semibold text-ramadan-teal mt-3">
          {{ dailyHadith.source }}
        </p>
        <button
          @click="activeModal = null"
          class="mt-5 w-full py-2.5 rounded-full bg-ramadan-gold text-white font-semibold text-sm"
        >
          Tutup
        </button>
      </div>
    </div>

    <!-- Modal Radio Kultum -->
    <div
      v-if="kultumOpen"
      class="fixed inset-0 bg-black/55 backdrop-blur-sm z-[75] flex items-end justify-center"
      @click.self="closeKultum"
    >
      <section
        class="bg-white rounded-t-3xl p-5 w-full max-w-[430px] max-h-[85dvh] overflow-y-auto shadow-2xl"
      >
        <div class="flex items-start justify-between gap-3">
          <div>
            <p
              class="text-[10px] uppercase tracking-[.18em] text-ramadan-gold font-bold"
            >
              Ramadan Smart Audio
            </p>
            <h3 class="text-lg font-bold text-ramadan-dark mt-1">
              Radio & Kultum
            </h3>
            <p class="text-[11px] text-slate-500 mt-1">
              Prioritas Jawa Timur; jika belum tersedia, tampilkan stasiun dari
              Indonesia.
            </p>
          </div>
          <button
            @click="closeKultum"
            class="w-8 h-8 rounded-full bg-slate-100 text-slate-500"
            aria-label="Tutup"
          >
            ×
          </button>
        </div>
        <div class="mt-4 rounded-2xl bg-ramadan-dark p-4 text-white">
          <div class="flex items-center gap-2">
            <span
              class="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center"
              ><Radio class="w-4 h-4 text-ramadan-gold"
            /></span>
            <div class="min-w-0 flex-1">
              <p class="text-[10px] text-teal-100/70">Sedang dipilih</p>
              <p class="text-sm font-bold truncate">
                {{ selectedRadio?.name || "Pilih stasiun radio" }}
              </p>
            </div>
            <span v-if="radioLoading" class="text-[10px] text-teal-100"
              >Memuat…</span
            >
          </div>
          <p class="text-[10px] text-teal-100/75 mt-3">
            Pemutar audio tetap melayang di bagian bawah layar meskipun Anda
            berpindah halaman.
          </p>
          <p v-if="radioError" class="text-[10px] text-amber-200 mt-2">
            {{ radioError }}
          </p>
        </div>
        <div class="flex items-center justify-between mt-4">
          <h4 class="text-xs font-bold text-ramadan-dark">Stasiun tersedia</h4>
          <button
            @click="loadRadioStations"
            class="text-[10px] font-semibold text-ramadan-teal"
          >
            Muat ulang
          </button>
        </div>
        <p
          v-if="radioLoading && !radioStations.length"
          class="text-xs text-slate-500 py-5 text-center"
        >
          Mencari stasiun radio…
        </p>
        <p
          v-else-if="!radioStations.length"
          class="text-xs text-slate-500 py-5 text-center"
        >
          {{
            radioError ||
            "Belum ada stasiun yang tersedia dari direktori radio."
          }}
        </p>
        <div v-else class="mt-2 space-y-2">
          <button
            v-for="station in radioStations"
            :key="station.stationuuid"
            @click="selectRadio(station)"
            class="w-full flex items-center gap-3 rounded-2xl border p-3 text-left transition"
            :class="
              selectedRadio?.stationuuid === station.stationuuid
                ? 'border-ramadan-teal bg-teal-50'
                : 'border-slate-100 bg-slate-50'
            "
          >
            <span
              class="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-ramadan-teal"
              ><Radio class="w-4 h-4"
            /></span>
            <span class="min-w-0 flex-1">
              <span class="block text-xs font-bold text-slate-800 truncate">{{
                station.name
              }}</span>
              <span class="block text-[10px] text-slate-500 truncate"
                >{{ station.state || station.country || "Radio internet" }} ·
                {{ station.codec || "Audio" }}
                {{ station.bitrate ? station.bitrate + " kbps" : "" }}</span
              >
            </span>
            <span class="text-[10px] font-semibold text-ramadan-teal">{{
              selectedRadio?.stationuuid === station.stationuuid
                ? "Dipilih"
                : "Putar"
            }}</span>
          </button>
        </div>
      </section>
    </div>

    <!-- Modal Tentang Aplikasi -->
    <div
      v-if="activeModal === 'about'"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-[70] flex items-center justify-center p-5"
      @click.self="activeModal = null"
    >
      <div class="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl">
        <div
          class="w-12 h-12 rounded-2xl bg-ramadan-teal/10 text-ramadan-teal mx-auto flex items-center justify-center mb-3"
        >
          <Info class="w-6 h-6" />
        </div>
        <h3 class="text-lg font-bold text-ramadan-dark text-center">
          Tentang Aplikasi
        </h3>
        <p class="text-[11px] text-slate-500 text-center mt-0.5">
          RAMADAN SMART • Sahabat Ibadah Harian
        </p>

        <div
          class="mt-4 space-y-2.5 text-xs text-slate-600 bg-slate-50 rounded-2xl p-4"
        >
          <div class="flex justify-between gap-2">
            <span class="text-slate-400">Nama</span>
            <span class="font-semibold text-slate-800">Ramadan Smart</span>
          </div>
          <div class="flex justify-between gap-2">
            <span class="text-slate-400">Dibuat</span>
            <span class="font-semibold text-slate-800">Desember 2026</span>
          </div>
          <div class="flex justify-between gap-2">
            <span class="text-slate-400">Sumber Jadwal</span>
            <span class="font-semibold text-slate-800 text-right"
              >Kemenag RI (via API)</span
            >
          </div>
          <p
            class="pt-2 border-t border-slate-200/80 text-[11px] leading-relaxed text-slate-500"
          >
            Aplikasi pendamping ibadah harian yang menyajikan jadwal sholat &
            imsakiyah mengacu pada data resmi Kementerian Agama Republik
            Indonesia (Kemenag RI), Al-Qur’an & murottal, doa harian, jurnal
            ibadah, serta informasi kajian.
          </p>
        </div>

        <button
          @click="activeModal = null"
          class="mt-5 w-full py-2.5 rounded-full bg-ramadan-teal text-white font-semibold text-sm"
        >
          Tutup
        </button>
      </div>
    </div>

    <!-- Pusat notifikasi aplikasi -->
    <div
      v-if="notificationOpen"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-[80] flex items-end justify-center"
      @click.self="notificationOpen = false"
    >
      <section
        class="bg-white rounded-t-3xl p-5 w-full max-w-[430px] max-h-[85dvh] overflow-y-auto shadow-2xl"
      >
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-bold text-ramadan-dark">Notifikasi Ramadan</h3>
            <p class="text-[11px] text-slate-500">
              Pengingat sholat, imsak, sahur, berbuka, dan info kajian
            </p>
          </div>
          <button
            @click="notificationOpen = false"
            class="text-slate-400 text-xl"
            aria-label="Tutup"
          >
            ×
          </button>
        </div>
        <div class="mt-4 space-y-2">
          <article
            v-for="item in notificationItems"
            :key="item.id"
            class="rounded-2xl bg-slate-50 p-3"
          >
            <p class="text-xs font-bold text-ramadan-dark">{{ item.title }}</p>
            <p class="text-[11px] text-slate-600 mt-1">{{ item.body }}</p>
            <p class="text-[9px] text-slate-400 mt-1">{{ item.time }}</p>
          </article>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import {
  MoonStar,
  Bell,
  ArrowRight,
  Sparkles,
  HandHeart,
  MapPin,
  Sun,
  Sunrise,
  Sunset,
  Moon,
  CloudSun,
  Radio,
  Info,
  CalendarDays,
} from "lucide-vue-next";
import { api } from "../services/api";
import { dateKey, readActivities, readJournal } from "../services/activity";

const selectedCityId = ref(localStorage.getItem("ramadan_city") || "1618");
const activeModal = ref(null);
const notificationOpen = ref(false);
const kultumOpen = ref(false);
const radioStations = ref([]);
const selectedRadio = ref(null);
const radioLoading = ref(false);
const radioError = ref("");

const scheduleError = ref("");
const now = ref(Date.now());
const notificationPermission = ref(
  typeof Notification === "undefined" ? "unsupported" : Notification.permission,
);
const notifiedKeys = new Set();
const RAMADAN_START = new Date("2027-02-08T00:00:00+07:00").getTime();
const todayKey = dateKey();
const tadarusToday = ref(
  readActivities()
    .filter((a) => a.type === "tadarus" && a.date === todayKey)
    .reduce((sum, a) => sum + Number(a.pages || 0), 0),
);
const todayJournal = computed(() => readJournal()[todayKey] || {});
const sholatCount = computed(
  () =>
    (todayJournal.value.checklist || []).slice(1, 6).filter((i) => i.done)
      .length,
);
const dzikirCount = computed(
  () =>
    (todayJournal.value.checklist || []).slice(8, 10).filter((i) => i.done)
      .length,
);
const todayProgress = computed(() => {
  const j = todayJournal.value;
  const activity = readActivities().filter((a) => a.date === todayKey);
  const done =
    Number(j.completedCount || 0) +
    (activity.some((a) => a.type === "tadarus") ? 1 : 0) +
    (activity.some((a) => a.type === "quran") ? 1 : 0);
  const total = Number(j.total || 10) + 2;
  return Math.min(100, Math.round((done / total) * 100));
});
const weeklyStats = computed(() => {
  const journal = readJournal();
  const activities = readActivities();
  const today = new Date();
  return Array.from({ length: 7 }, (_, idx) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - idx));
    const key = dateKey(d);
    const j = journal[key] || {};
    const dayActs = activities.filter((a) => a.date === key);
    const done =
      Number(j.completedCount || 0) +
      (dayActs.some((a) => a.type === "tadarus") ? 1 : 0) +
      (dayActs.some((a) => a.type === "quran") ? 1 : 0);
    const total = Number(j.total || 10) + 2;
    return {
      key,
      label: d.toLocaleDateString("id-ID", { weekday: "short" }).toUpperCase(),
      value: Math.min(100, Math.round((done / total) * 100)),
    };
  });
});

const lineChartData = computed(() => {
  const data = weeklyStats.value;
  const width = 210;
  const padX = 14;
  const topY = 12;
  const bottomY = 60;
  const usableW = width - padX * 2;
  const usableH = bottomY - topY;
  const stepX = data.length > 1 ? usableW / (data.length - 1) : 0;

  const points = data.map((d, idx) => {
    const val = Math.max(0, Math.min(100, Number(d.value || 0)));
    return {
      key: d.key,
      value: val,
      x: Number((padX + idx * stepX).toFixed(1)),
      y: Number((bottomY - (val / 100) * usableH).toFixed(1)),
    };
  });

  if (!points.length) {
    return { points: [], linePath: "", areaPath: "" };
  }

  let linePath = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const cx = Number(((prev.x + curr.x) / 2).toFixed(1));
    linePath += ` C ${cx} ${prev.y}, ${cx} ${curr.y}, ${curr.x} ${curr.y}`;
  }

  const last = points[points.length - 1];
  const first = points[0];
  const areaPath = `${linePath} L ${last.x} ${bottomY} L ${first.x} ${bottomY} Z`;

  return { points, linePath, areaPath };
});

const countdownParts = computed(() => {
  const diff = Math.max(0, RAMADAN_START - now.value);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
});
const isRamadan = computed(() => now.value >= RAMADAN_START);
const countdownUnits = computed(() => [
  { label: "Hari", value: countdownParts.value.days },
  { label: "Jam", value: String(countdownParts.value.hours).padStart(2, "0") },
  {
    label: "Menit",
    value: String(countdownParts.value.minutes).padStart(2, "0"),
  },
  {
    label: "Detik",
    value: String(countdownParts.value.seconds).padStart(2, "0"),
  },
]);
const todaySchedule = ref({
  imsak: "--:--",
  subuh: "--:--",
  dzuhur: "--:--",
  ashar: "--:--",
  maghrib: "--:--",
  isya: "--:--",
});
const prayerTimes = computed(() => [
  { label: "Subuh", time: todaySchedule.value.subuh, icon: Sunrise },
  { label: "Dzuhur", time: todaySchedule.value.dzuhur, icon: Sun },
  { label: "Ashar", time: todaySchedule.value.ashar, icon: CloudSun },
  { label: "Maghrib", time: todaySchedule.value.maghrib, icon: Sunset },
  { label: "Isya", time: todaySchedule.value.isya, icon: Moon },
]);

const nextPrayer = computed(() => {
  const list = prayerTimes.value;
  const current = new Date(now.value);

  for (const item of list) {
    if (!item.time || item.time === "--:--") continue;
    const [h, m] = item.time.split(":").map(Number);
    if (!Number.isFinite(h) || !Number.isFinite(m)) continue;

    const target = new Date(current);
    target.setHours(h, m, 0, 0);

    if (target.getTime() > current.getTime()) {
      const diff = target.getTime() - current.getTime();
      const hrs = String(Math.floor(diff / 3600000)).padStart(2, "0");
      const mins = String(Math.floor((diff % 3600000) / 60000)).padStart(
        2,
        "0",
      );
      const secs = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
      return {
        label: item.label,
        time: item.time,
        countdown: `${hrs}:${mins}:${secs}`,
      };
    }
  }

  const subuh = list[0];
  if (subuh?.time && subuh.time !== "--:--") {
    const [h, m] = subuh.time.split(":").map(Number);
    const target = new Date(current);
    target.setDate(target.getDate() + 1);
    target.setHours(h, m, 0, 0);
    const diff = Math.max(0, target.getTime() - current.getTime());
    const hrs = String(Math.floor(diff / 3600000)).padStart(2, "0");
    const mins = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    const secs = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
    return {
      label: subuh.label,
      time: subuh.time,
      countdown: `${hrs}:${mins}:${secs}`,
    };
  }

  return { label: "Subuh", time: "--:--", countdown: "--:--:--" };
});

const hadiths = [
  {
    text: "Barangsiapa berpuasa Ramadan karena iman dan mengharap pahala, diampuni dosa-dosanya yang telah lalu.",
    source: "HR. Bukhari dan Muslim",
  },
  {
    text: "Puasa adalah perisai; maka jangan berkata kotor dan jangan berbuat bodoh.",
    source: "HR. Bukhari",
  },
  {
    text: "Barangsiapa memberi makan orang yang berpuasa untuk berbuka, ia mendapat pahala seperti orang yang berpuasa itu.",
    source: "HR. Tirmidzi",
  },
  {
    text: "Amalan yang paling dicintai Allah adalah amalan yang kontinu meskipun sedikit.",
    source: "HR. Bukhari dan Muslim",
  },
  { text: "Sedekah tidaklah mengurangi harta.", source: "HR. Muslim" },
  {
    text: "Barangsiapa menempuh jalan untuk mencari ilmu, Allah mudahkan baginya jalan menuju surga.",
    source: "HR. Muslim",
  },
  {
    text: "Kata-kata yang baik adalah sedekah.",
    source: "HR. Bukhari dan Muslim",
  },
];
const localDayNumber = computed(() => {
  const date = new Date(now.value);
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor(
    (new Date(date.getFullYear(), date.getMonth(), date.getDate()) - start) /
      86400000,
  );
});
const dailyHadith = computed(
  () => hadiths[(localDayNumber.value - 1 + hadiths.length) % hadiths.length],
);

const ramadanBanners = [
  { image: "/banner1.png", alt: "Banner Ramadan 1" },
  { image: "/banner2.png", alt: "Banner Ramadan 2" },
];
const bannerIndex = ref(0);
const parallaxOffset = ref(0);

function handleScroll() {
  parallaxOffset.value = Math.min(window.scrollY * 0.1, 20);
}

const currentHHMM = computed(() => {
  const d = new Date(now.value);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
});

const notificationItems = computed(() => {
  const hhmm = currentHHMM.value;
  const items = [
    {
      id: "sahur",
      title: "Pengingat Sahur",
      body: `Persiapkan sahur sebelum waktu imsak ${todaySchedule.value.imsak}.`,
      time: `Imsak ${todaySchedule.value.imsak}`,
    },
    {
      id: "imsak",
      title: "Waktu Imsak",
      body: "Segera selesaikan makan sahur dan bersiap menjalankan puasa.",
      time: todaySchedule.value.imsak,
    },
    {
      id: "buka",
      title: "Waktu Berbuka",
      body: "Alhamdulillah, waktu Maghrib telah tiba. Selamat berbuka puasa.",
      time: todaySchedule.value.maghrib,
    },
    {
      id: "kajian",
      title: "Info Kajian",
      body: "Lihat pembaruan jadwal dan informasi kajian pada menu Info Kajian.",
      time: "Periksa menu Info Kajian",
    },
  ];

  const prayers = [
    { id: "subuh", label: "Subuh", time: todaySchedule.value.subuh },
    { id: "dzuhur", label: "Dzuhur", time: todaySchedule.value.dzuhur },
    { id: "ashar", label: "Ashar", time: todaySchedule.value.ashar },
    { id: "maghrib", label: "Maghrib", time: todaySchedule.value.maghrib },
    { id: "isya", label: "Isya", time: todaySchedule.value.isya },
  ];

  for (const p of prayers) {
    if (p.time && p.time !== "--:--" && hhmm >= p.time) {
      items.unshift({
        id: `sholat-${p.id}`,
        title: `Waktu Sholat ${p.label}`,
        body: `Telah masuk waktu sholat ${p.label} (${p.time} WIB). Mari tunaikan sholat.`,
        time: `${p.time} WIB`,
      });
    }
  }

  return items;
});
const unreadCount = computed(() => notificationItems.value.length);

function showModal(name) {
  if (name === "hadits") activeModal.value = "hadits";
}

async function openKultum() {
  kultumOpen.value = true;
  if (!radioStations.value.length) await loadRadioStations();
}

function closeKultum() {
  kultumOpen.value = false;
}

async function loadRadioStations() {
  radioLoading.value = true;
  radioError.value = "";
  try {
    const stations = await api.getRadioStations("East Java");
    radioStations.value = stations;
    if (!stations.length)
      radioError.value =
        "Direktori belum menemukan stasiun Jawa Timur. Coba muat ulang nanti.";
  } catch (error) {
    radioError.value = "Daftar radio gagal dimuat. Periksa koneksi internet.";
    console.warn("Radio Browser API gagal:", error);
  } finally {
    radioLoading.value = false;
  }
}

function selectRadio(station) {
  selectedRadio.value = station;
  radioError.value = "";
  const src = station.url_resolved || station.url;
  if (!src) {
    radioError.value =
      "Stasiun ini tidak memiliki alamat streaming yang valid.";
    return;
  }
  window.dispatchEvent(
    new CustomEvent("ramadan:play-audio", {
      detail: {
        kind: "radio",
        title: station.name || "Radio Ramadan",
        subtitle: station.state || station.country || "Siaran langsung",
        src,
      },
    }),
  );
}

async function enableNotifications() {
  if (!("Notification" in window)) {
    notificationPermission.value = "unsupported";
    return;
  }
  try {
    notificationPermission.value = await Notification.requestPermission();
    if (notificationPermission.value === "granted") {
      const registration = await navigator.serviceWorker?.ready;
      if (registration)
        await registration.showNotification("Notifikasi Ramadan Smart aktif", {
          body: "Pengingat sahur, imsak, berbuka, dan info kajian siap ditampilkan.",
          icon: "/pwa-192x192.png",
          badge: "/pwa-192x192.png",
        });
      else
        new Notification("Notifikasi Ramadan Smart aktif", {
          body: "Pengingat Ramadan siap ditampilkan.",
        });
    }
  } catch (error) {
    console.warn("Izin notifikasi tidak tersedia:", error);
  }
}

function requestLocationPermission() {
  if (!("geolocation" in navigator)) return;
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const coords = {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
        updatedAt: Date.now(),
      };
      localStorage.setItem("ramadan_user_coords", JSON.stringify(coords));
      window.dispatchEvent(
        new CustomEvent("ramadan:location-updated", { detail: coords }),
      );
    },
    (error) => {
      console.warn("Izin lokasi ditolak atau gagal:", error.message);
    },
    { enableHighAccuracy: true, timeout: 10000 },
  );
}

function maybeNotifySchedule() {
  if (notificationPermission.value !== "granted") return;
  const nowDate = new Date();
  const hhmm = `${String(nowDate.getHours()).padStart(2, "0")}:${String(nowDate.getMinutes()).padStart(2, "0")}`;
  const [ih, im] = (todaySchedule.value.imsak || "").split(":").map(Number);
  const [mh, mm] = (todaySchedule.value.maghrib || "").split(":").map(Number);
  if (![ih, im, mh, mm].every(Number.isFinite)) return;

  const sahurDate = new Date(nowDate);
  sahurDate.setHours(ih, im - 60, 0, 0);
  const sahur = `${String(sahurDate.getHours()).padStart(2, "0")}:${String(sahurDate.getMinutes()).padStart(2, "0")}`;

  const candidates = [
    {
      id: "sahur",
      time: sahur,
      title: "Waktunya Sahur",
      body: "Jangan lupa bersahur dan siapkan diri sebelum imsak.",
    },
    {
      id: "imsak",
      time: todaySchedule.value.imsak,
      title: "Waktu Imsak",
      body: "Waktu imsak telah tiba. Selesaikan sahur.",
    },
    {
      id: "subuh",
      time: todaySchedule.value.subuh,
      title: "Waktu Sholat Subuh",
      body: `Telah masuk waktu sholat Subuh (${todaySchedule.value.subuh}).`,
    },
    {
      id: "dzuhur",
      time: todaySchedule.value.dzuhur,
      title: "Waktu Sholat Dzuhur",
      body: `Telah masuk waktu sholat Dzuhur (${todaySchedule.value.dzuhur}).`,
    },
    {
      id: "ashar",
      time: todaySchedule.value.ashar,
      title: "Waktu Sholat Ashar",
      body: `Telah masuk waktu sholat Ashar (${todaySchedule.value.ashar}).`,
    },
    {
      id: "maghrib",
      time: todaySchedule.value.maghrib,
      title: "Waktu Sholat Maghrib & Berbuka",
      body: "Alhamdulillah, waktu Maghrib & berbuka telah tiba.",
    },
    {
      id: "isya",
      time: todaySchedule.value.isya,
      title: "Waktu Sholat Isya",
      body: `Telah masuk waktu sholat Isya (${todaySchedule.value.isya}).`,
    },
  ];

  for (const item of candidates) {
    const key = `${todayKey}:${item.id}`;
    if (hhmm === item.time && !notifiedKeys.has(key)) {
      notifiedKeys.add(key);
      navigator.serviceWorker?.ready
        .then((reg) =>
          reg.showNotification(item.title, {
            body: item.body,
            icon: "/pwa-192x192.png",
            badge: "/pwa-192x192.png",
          }),
        )
        .catch(() => new Notification(item.title, { body: item.body }));
    }
  }
}

const formattedToday = computed(() =>
  new Date(now.value).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }),
);
const formattedTime = computed(() =>
  new Date(now.value)
    .toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    })
    .replace(/\./g, ":"),
);

const fetchJadwal = async () => {
  try {
    localStorage.setItem("ramadan_city", selectedCityId.value);
    const nowDate = new Date();
    const data = await api.getJadwalSholat(
      selectedCityId.value,
      nowDate.getFullYear(),
      nowDate.getMonth() + 1,
    );
    if (!data?.jadwal?.length) throw new Error("Data jadwal belum tersedia.");

    const todayStr = [
      nowDate.getFullYear(),
      String(nowDate.getMonth() + 1).padStart(2, "0"),
      String(nowDate.getDate()).padStart(2, "0"),
    ].join("-");

    const match =
      data.jadwal.find((j) => j.date === todayStr) ||
      data.jadwal[nowDate.getDate() - 1];

    if (!match) throw new Error("Jadwal untuk tanggal ini belum tersedia.");

    todaySchedule.value = {
      imsak: match.imsak || "--:--",
      subuh: match.subuh || "--:--",
      dzuhur: match.dzuhur || "--:--",
      ashar: match.ashar || "--:--",
      maghrib: match.maghrib || "--:--",
      isya: match.isya || "--:--",
    };
    scheduleError.value = "";
  } catch (error) {
    scheduleError.value =
      "Jadwal tidak dapat dimuat. Periksa koneksi internet.";
    console.warn("Jadwal salat gagal dimuat:", error);
  }
};

const permissionPromptOpen = ref(false);

function dismissPermissionPrompt() {
  localStorage.setItem("ramadan_permissions_prompt_seen", "1");
  permissionPromptOpen.value = false;
}

async function acceptPermissionPrompt() {
  localStorage.setItem("ramadan_permissions_prompt_seen", "1");
  permissionPromptOpen.value = false;
  await enableNotifications();
  requestLocationPermission();
}

let clockTimer;
let bannerTimer;

onMounted(() => {
  fetchJadwal();
  clockTimer = window.setInterval(() => {
    now.value = Date.now();
    maybeNotifySchedule();
  }, 1000);
  bannerTimer = window.setInterval(() => {
    if (isRamadan.value)
      bannerIndex.value = (bannerIndex.value + 1) % ramadanBanners.length;
  }, 5000);
  window.addEventListener("scroll", handleScroll, { passive: true });

  const promptSeen = localStorage.getItem("ramadan_permissions_prompt_seen");
  if (!promptSeen) {
    permissionPromptOpen.value = true;
  }
});

onUnmounted(() => {
  window.clearInterval(clockTimer);
  window.clearInterval(bannerTimer);
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style scoped>
/* Latar halaman bernuansa warm off-white lembut khas Ramadan */
.home-page {
  background:
    radial-gradient(
      circle at top right,
      rgba(201, 161, 74, 0.08),
      transparent 42%
    ),
    radial-gradient(
      circle at 10% 60%,
      rgba(13, 105, 91, 0.05),
      transparent 38%
    ),
    #f6f4ee !important;
}

/* Area layar pertama: rapi dan konsisten di semua device */
.above-fold {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-bottom: 12px;
}

/* Header dengan gradasi emerald dalam + motif geometris halus + aksen emas */
.home-header {
  overflow: hidden;
  background:
    radial-gradient(
      circle at 85% 15%,
      rgba(201, 161, 74, 0.22),
      transparent 45%
    ),
    repeating-linear-gradient(
      45deg,
      rgba(255, 255, 255, 0.025) 0px,
      rgba(255, 255, 255, 0.025) 1px,
      transparent 1px,
      transparent 14px
    ),
    linear-gradient(155deg, #0b5a4e 0%, #093d37 60%, #072926 100%) !important;
  border-bottom: 1.5px solid rgba(201, 161, 74, 0.35);
  box-shadow: 0 10px 26px rgba(7, 41, 38, 0.22);
}

.ramadan-ornaments {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.lantern {
  position: absolute;
  top: 0;
  transform-origin: top center;
  animation: lanternSway 4.2s ease-in-out infinite;
}

.lantern-left {
  width: 24px;
  right: 76px;
}

.lantern-right {
  width: 19px;
  right: 52px;
  animation-delay: -1.6s;
  animation-duration: 3.6s;
}

@keyframes lanternSway {
  0%,
  100% {
    transform: rotate(-3deg);
  }
  50% {
    transform: rotate(3deg);
  }
}

.star-dot {
  position: absolute;
  color: #f3d27a;
  opacity: 0.45;
  animation: starTwinkle 2.8s ease-in-out infinite;
}

.star-1 {
  top: 14px;
  right: 112px;
  font-size: 10px;
}

.star-2 {
  top: 34px;
  right: 132px;
  font-size: 8px;
  animation-delay: 0.9s;
}

.star-3 {
  top: 18px;
  left: 46%;
  font-size: 9px;
  animation-delay: 1.5s;
}

@keyframes starTwinkle {
  0%,
  100% {
    opacity: 0.25;
    transform: scale(0.9);
  }
  50% {
    opacity: 0.75;
    transform: scale(1.15);
  }
}

/* Siluet Masjid di Kartu Jadwal Sholat */
.mosque-silhouette {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 76px;
  pointer-events: none;
  z-index: 1;
}

/* Ornamen Sabit di Kartu Countdown */
.countdown-ornament {
  position: absolute;
  top: -12px;
  right: -14px;
  width: 110px;
  height: 110px;
  pointer-events: none;
  z-index: 0;
}

.countdown-panel > :not(.countdown-ornament) {
  position: relative;
  z-index: 1;
}

.countdown-panel {
  position: relative;
  background:
    radial-gradient(
      circle at 92% 18%,
      rgba(201, 161, 74, 0.28),
      transparent 45%
    ),
    linear-gradient(145deg, #0b4640 0%, #082e2b 100%) !important;
  border: 1px solid rgba(201, 161, 74, 0.26);
  box-shadow: 0 10px 22px rgba(7, 34, 32, 0.2);
}

.countdown-panel .rounded-2xl {
  background: rgba(255, 255, 255, 0.07) !important;
  border: 1px solid rgba(201, 161, 74, 0.22);
  backdrop-filter: blur(4px);
}

.countdown-panel strong {
  color: #f3d27a;
}

/* Parallax Banner Ramadan */
.ramadan-banner {
  position: relative;
  height: 168px;
  background: #0d695b;
  border: 1px solid rgba(201, 161, 74, 0.3);
}

.ramadan-banner-track {
  display: flex;
  height: 100%;
  width: 100%;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.ramadan-banner-slide {
  min-width: 100%;
  height: 100%;
  overflow: hidden;
}

.ramadan-banner-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.15s ease-out;
}

.ramadan-banner-dots {
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 6px;
}

.ramadan-banner-dots button {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.55);
  border: none;
  padding: 0;
  transition: all 0.25s ease;
}

.ramadan-banner-dots button.active {
  width: 20px;
  background: #c9a14a;
}

/* Grid fitur 3x2 terkunci dan proporsional */
.quick-actions {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.quick-action {
  min-height: 82px;
  padding: 12px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 1px solid #e9efec;
  border-radius: 19px;
  background: #fff;
  box-shadow: 0 5px 16px rgba(18, 55, 52, 0.045);
}

.quick-icon {
  width: 34px;
  height: 34px;
  border-radius: 11px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.quick-icon svg {
  width: 17px;
  height: 17px;
}

.quick-title {
  font-size: 11px;
  font-weight: 700;
  line-height: 1.15;
  color: #0b3532;
  white-space: nowrap;
}

/* Card Jadwal Sholat & Imsakiyah */
.prayer-hero-card {
  background:
    repeating-linear-gradient(
      -45deg,
      rgba(201, 161, 74, 0.03) 0px,
      rgba(201, 161, 74, 0.03) 1px,
      transparent 1px,
      transparent 16px
    ),
    linear-gradient(145deg, #092c2a 0%, #0d4a44 55%, #072220 100%);
  border: 1px solid rgba(201, 161, 74, 0.25);
}

.prayer-glow {
  position: absolute;
  border-radius: 999px;
  pointer-events: none;
  filter: blur(36px);
  opacity: 0.35;
}

.prayer-glow-1 {
  width: 140px;
  height: 140px;
  top: -50px;
  right: -30px;
  background: #c9a14a;
}

.prayer-glow-2 {
  width: 120px;
  height: 120px;
  bottom: -45px;
  left: -30px;
  background: #14b8a6;
}

.prayer-arch-line {
  position: absolute;
  inset: -40px 24px auto 24px;
  height: 110px;
  border-radius: 0 0 999px 999px;
  border-bottom: 1px solid rgba(201, 161, 74, 0.22);
  pointer-events: none;
}

.city-pill {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(6px);
}

.imsak-pill {
  background: rgba(201, 161, 74, 0.16);
  border: 1px solid rgba(201, 161, 74, 0.38);
}

.prayer-slot {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.prayer-slot.is-next {
  background: linear-gradient(
    180deg,
    rgba(201, 161, 74, 0.28),
    rgba(13, 105, 91, 0.48)
  );
  border-color: rgba(201, 161, 74, 0.78);
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.22);
  transform: translateY(-2px);
}

/* Ringkasan Ibadah */
.summary-main-card {
  background:
    repeating-linear-gradient(
      45deg,
      rgba(255, 255, 255, 0.02) 0px,
      rgba(255, 255, 255, 0.02) 1px,
      transparent 1px,
      transparent 16px
    ),
    linear-gradient(155deg, #092c2a 0%, #0d4a44 65%, #072422 100%);
  border: 1px solid rgba(201, 161, 74, 0.22);
}

.summary-glow {
  position: absolute;
  width: 130px;
  height: 130px;
  top: -55px;
  right: -35px;
  border-radius: 999px;
  background: #c9a14a;
  opacity: 0.24;
  filter: blur(34px);
  pointer-events: none;
}

.summary-side-card {
  background: linear-gradient(165deg, #0e544d 0%, #0a3a36 100%);
  border: 1px solid rgba(201, 161, 74, 0.22);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
}

.stat-badge {
  font-size: 11px;
  font-weight: 800;
  color: #f0cf7b;
  letter-spacing: 0.04em;
}

.stat-label {
  font-size: 9.5px;
  color: rgba(204, 251, 241, 0.8);
  line-height: 1.1;
}

.stat-val {
  font-size: 12px;
  font-weight: 700;
  color: #ffffff;
  font-variant-numeric: tabular-nums;
}

.stat-divider {
  height: 1px;
  width: 70%;
  margin: 0 auto;
  background: rgba(201, 161, 74, 0.2);
}
</style>
