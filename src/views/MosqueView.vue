<template>
  <div class="mosque-page">
    <!-- MAP FULLSCREEN -->
    <div class="map-rotator" :style="mapTransformStyle">
      <div id="mosque-map" class="map-container"></div>
    </div>
    <!-- KARAKTER 3D DI DEPAN LAYAR (Third-Person View) -->
    <div v-if="is3DView" class="char-3d-overlay" aria-hidden="true">
      <div class="char-3d-shadow"></div>
      <img
        src="/char.png"
        alt="Karakter Anda"
        class="char-3d-sprite"
        :class="{ 'is-walking': isLiveTracking }"
      />
    </div>

    <!-- ==========================================
         MODE 2: LIVE TRACKING HEADER
    =========================================== -->
    <div v-if="selectedMosque && isNavigating" class="route-header-card">
      <div class="route-points">
        <div class="route-row">
          <span class="dot-origin">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="white">
              <path
                d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"
                transform="rotate(-90 12 12)"
              />
            </svg>
          </span>
          <span class="route-text">{{ userLocationName }}</span>
        </div>
        <div class="route-divider"></div>
        <div class="route-row">
          <span class="dot-dest"></span>
          <span class="route-text font-semibold">{{
            selectedMosque.name
          }}</span>
        </div>
      </div>
      <button class="btn-edit-route" @click="exitNavigation">Edit</button>
    </div>
    <!-- INDIKATOR KOMPAS (U/T/S/B) -->
    <button
      v-if="isNavigating"
      class="compass-widget"
      :class="{ active: isHeadingMode }"
      @click="toggleHeadingMode"
      aria-label="Kompas Arah"
    >
      <div
        class="compass-dial"
        :style="{ transform: `rotate(${-mapRotation}deg)` }"
      >
        <span class="c-dir c-n">U</span>
        <span class="c-dir c-e">T</span>
        <span class="c-dir c-s">S</span>
        <span class="c-dir c-w">B</span>
        <div class="compass-needle"></div>
      </div>
    </button>

    <!-- FLOATING BUTTONS (Kiri: Back, Kanan: Recenter / GPS) -->
    <button
      class="fab-circle fab-back"
      :class="{ 'with-sheet': !isNavigating }"
      @click="handleBack"
      aria-label="Kembali"
    >
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        stroke="currentColor"
        stroke-width="2.2"
        fill="none"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M15 19l-7-7 7-7"
        />
      </svg>
    </button>

    <!-- TOMBOL 3D VIEW (Di atas tombol Posisi Saya) -->
    <button
      class="fab-circle fab-3d"
      :class="{ 'with-sheet': !isNavigating, 'active-3d': is3DView }"
      @click="toggle3DView"
      aria-label="Ubah Tampilan 3D"
      title="Mode 3D"
    >
      <span class="text-[11px] font-extrabold leading-none">
        {{ is3DView ? "2D" : "3D" }}
      </span>
    </button>
    <button
      class="fab-circle fab-gps"
      :class="{ 'with-sheet': !isNavigating, 'active-track': isLiveTracking }"
      @click="recenterMap"
      aria-label="Posisi Saya"
    >
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        stroke="currentColor"
        stroke-width="2"
        fill="none"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3m0 14v3M2 12h3m14 0h3" stroke-linecap="round" />
        <circle cx="12" cy="12" r="7" stroke-dasharray="1 0" />
      </svg>
    </button>

    <!-- INFO ESTIMASI RUTE SAAT LIVE TRACKING -->
    <div v-if="isNavigating && routeInfo" class="nav-info-pill">
      <div>
        <span class="nav-distance">{{ routeInfo.distance }}</span>
        <span class="nav-dot">•</span>
        <span class="nav-duration">{{ routeInfo.duration }}</span>
      </div>
      <span class="nav-badge">Live Tracking Aktif</span>
    </div>

    <!-- ==========================================
         MODE 1: BOTTOM SHEET DAFTAR MASJID & MUSHOLLA
    =========================================== -->
    <div v-if="!isNavigating" class="bottom-sheet">
      <div class="sheet-handle"></div>
      <h2 class="sheet-title">Mau ke masjid atau musholla mana?</h2>

      <!-- Search Bar -->
      <div class="mb-3">
        <SmartSearchBar
          v-model="searchQuery"
          :items="mosques"
          item-key="id"
          placeholder="Cari masjid atau musholla terdekat..."
          :get-label="(m) => m.name"
          :get-sublabel="(m) => `${m.distanceText || ''} • ${m.address || ''}`"
          :get-search-text="(m) => `${m.name} ${m.address || ''}`"
          @select="selectMosqueAndRoute"
        />
      </div>
      <!-- Filter Kategori -->
      <div class="filter-chips">
        <button
          class="chip-btn"
          :class="{ active: activeCategory === 'all' }"
          @click="activeCategory = 'all'"
        >
          Terdekat
        </button>
        <button
          class="chip-btn"
          :class="{ active: activeCategory === 'Masjid' }"
          @click="activeCategory = 'Masjid'"
        >
          Masjid
        </button>
        <button
          class="chip-btn"
          :class="{ active: activeCategory === 'Musholla' }"
          @click="activeCategory = 'Musholla'"
        >
          Musholla
        </button>
      </div>

      <!-- Status Loading / Kosong -->
      <div v-if="loading" class="status-msg">
        Mencari masjid & musholla di sekitar lokasi Anda...
      </div>
      <div v-else-if="errorMsg" class="status-msg" style="color: #dc2626">
        Error: {{ errorMsg }}
      </div>
      <div v-else-if="filteredMosques.length === 0" class="status-msg">
        Tidak ditemukan masjid/musholla. Coba periksa izin GPS atau kata kunci
        lain.
      </div>

      <!-- Daftar Masjid & Musholla -->
      <div v-else class="mosque-list">
        <div
          v-for="item in filteredMosques"
          :key="item.id"
          class="mosque-item"
          @click="selectMosqueAndRoute(item)"
        >
          <div class="mosque-icon">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M12 2L4 7v2h16V7l-8-5zm-6 9v9h4v-5h4v5h4v-9H6z" />
            </svg>
          </div>
          <div class="mosque-detail">
            <div class="mosque-name-row">
              <span class="mosque-name">{{ item.name }}</span>
              <span class="mosque-dist">{{ item.distanceText }}</span>
            </div>
            <p class="mosque-address">{{ item.address }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import SmartSearchBar from "../components/SmartSearchBar.vue";
import { fuzzyFilter } from "../services/fuzzySearch";

const router = useRouter();

// State
const map = ref(null);
const userMarker = ref(null);
const userAccuracyCircle = ref(null);
const routeLayer = ref(null);
const mosqueMarkers = ref([]);
const watchId = ref(null);
const syncTimer = ref(null);

// Default fallback: Probolinggo / Kraksaan (jika GPS ditolak)
const savedCoords = (() => {
  try {
    return JSON.parse(localStorage.getItem("ramadan_user_coords") || "null");
  } catch {
    return null;
  }
})();

// Default fallback: Probolinggo / Kraksaan (jika GPS belum tersedia)
const userCoords = ref(
  savedCoords && typeof savedCoords.lat === "number"
    ? { lat: savedCoords.lat, lng: savedCoords.lng }
    : { lat: -7.7569, lng: 113.4167 },
);
const userLocationName = ref("Lokasi Anda Saat Ini");
const isLiveTracking = ref(false);
const isNavigating = ref(false);
const loading = ref(true);
const searchQuery = ref("");

const mosques = ref([]);
const selectedMosque = ref(null);
const routeInfo = ref(null);

// Hitung jarak (Haversine) dalam meter
function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371e3;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatDistance(meters) {
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

// Tambahkan di bagian State
const activeCategory = ref("all"); // 'all' | 'Masjid' | 'Musholla'

// Ganti computed filteredMosques dengan versi reaktif ini
const filteredMosques = computed(() => {
  const { lat, lng } = userCoords.value;

  // Hitung ulang jarak & filter kategori terlebih dahulu
  const withDistance = mosques.value
    .map((m) => {
      const dist = getDistance(lat, lng, m.lat, m.lng);
      return {
        ...m,
        distance: dist,
        distanceText: formatDistance(dist),
      };
    })
    .filter(
      (m) =>
        activeCategory.value === "all" || m.category === activeCategory.value,
    );

  // Jika ada kata kunci, gunakan fuzzyFilter (toleran typo)
  const q = searchQuery.value.trim();
  const result = q
    ? fuzzyFilter(withDistance, q, (m) => `${m.name} ${m.address || ""}`)
    : withDistance;

  // Jika tidak sedang mencari, urutkan dari yang paling dekat
  if (!q) {
    result.sort((a, b) => a.distance - b.distance);
  }

  return result.slice(0, 25);
});

function initMap() {
  map.value = L.map("mosque-map", {
    zoomControl: false,
    attributionControl: false,
  }).setView([userCoords.value.lat, userCoords.value.lng], 15);

  // Tile Google Maps (Roadmap / Peta Jalan)
  L.tileLayer("https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}", {
    maxZoom: 20,
    keepBuffer: 4,
    subdomains: ["mt0", "mt1", "mt2", "mt3"],
    attribution: "© Google Maps",
  }).addTo(map.value);

  setTimeout(() => {
    if (map.value) map.value.invalidateSize();
  }, 150);

  updateUserMarker(userCoords.value.lat, userCoords.value.lng, 25);
}

function updateUserMarker(lat, lng, accuracy = 20) {
  if (!map.value) return;

  const userIcon = L.divIcon({
    className: "custom-user-marker",
    html: `<div class="user-char-wrap">
             <img
               src="/char.png"
               alt="Posisi Anda"
               class="user-char-img"
             />
           </div>`,
    iconSize: [44, 44],
    iconAnchor: [22, 38],
  });

  if (!userMarker.value) {
    userMarker.value = L.marker([lat, lng], {
      icon: userIcon,
      zIndexOffset: 1000,
    }).addTo(map.value);
  } else {
    userMarker.value.setLatLng([lat, lng]);
  }

  if (!userAccuracyCircle.value) {
    userAccuracyCircle.value = L.circle([lat, lng], {
      radius: accuracy,
      color: "#3b82f6",
      fillColor: "#3b82f6",
      fillOpacity: 0.14,
      weight: 1,
    }).addTo(map.value);
  } else {
    userAccuracyCircle.value.setLatLng([lat, lng]).setRadius(accuracy);
  }
}

// Ambil lokasi GPS real-time (Live Tracking)
function startLiveTracking() {
  if (!navigator.geolocation) {
    fetchNearbyMosques(userCoords.value.lat, userCoords.value.lng);
    return;
  }

  isLiveTracking.value = true;
  let firstFix = true;

  watchId.value = navigator.geolocation.watchPosition(
    (pos) => {
      const { latitude, longitude, accuracy, heading } = pos.coords;
      userCoords.value = { lat: latitude, lng: longitude };
      localStorage.setItem(
        "ramadan_user_coords",
        JSON.stringify({
          lat: latitude,
          lng: longitude,
          updatedAt: Date.now(),
        }),
      );
      updateUserMarker(latitude, longitude, accuracy);

      if (firstFix) {
        firstFix = false;
        map.value.setView([latitude, longitude], 15);
        fetchNearbyMosques(latitude, longitude);
      }

      if (isNavigating.value && selectedMosque.value) {
        drawRoute(selectedMosque.value);

        // Jika mode kompas/hadap aktif, pusatkan peta ke user & putar arah
        if (isHeadingMode.value) {
          map.value.panTo([latitude, longitude], { animate: true });

          // Gunakan heading GPS jika user sedang bergerak, jika diam gunakan arah ke rute tujuan
          if (typeof heading === "number" && !isNaN(heading) && heading >= 0) {
            mapRotation.value = heading;
          } else {
            updateMapHeading();
          }
        }
      }
    },
    () => {
      isLiveTracking.value = false;
      fetchNearbyMosques(userCoords.value.lat, userCoords.value.lng);
    },
    { enableHighAccuracy: true, maximumAge: 3000, timeout: 10000 },
  );
}

// Parser CSV (aman untuk koma & tanda kutip ganda di dalam alamat)
function parseCSVLine(line) {
  const result = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

// Tambahkan state ini di bagian atas <script setup>
const errorMsg = ref("");

async function fetchNearbyMosques(lat, lng, isSilent = false) {
  if (!isSilent) {
    loading.value = true;
  }
  errorMsg.value = "";

  // Tambahkan timestamp &_t=... agar browser tidak memakai cache CSV lama
  const baseSheetUrl =
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vQDPH3I85S3R7nU-_Rv0di1OtKVIuj_saASmKFoB80StiZLD5vmb1GSTOg4_0NW1ZydPbLwERAlELJX/pub?output=csv";
  const sheetUrl = `${baseSheetUrl}&_t=${Date.now()}`;

  try {
    const res = await fetch(sheetUrl, { cache: "no-store" });
    if (!res.ok) throw new Error(`Gagal akses Sheet (HTTP ${res.status})`);
    let csvText = await res.text();

    csvText = csvText.replace(/^\uFEFF/, "");

    if (csvText.trim().startsWith("<")) {
      throw new Error(
        "URL tidak mengembalikan CSV (malah HTML). Cek menu Publish to web -> pilih CSV.",
      );
    }

    const rows = csvText.split(/\r?\n/).filter((r) => r.trim() !== "");
    if (rows.length < 2) {
      throw new Error("Isi Google Sheet kosong atau hanya ada 1 baris.");
    }

    // Cari otomatis baris header
    let headerRowIdx = -1;
    let headers = [];
    for (let r = 0; r < Math.min(rows.length, 15); r++) {
      const cols = parseCSVLine(rows[r]).map((h) => h.toLowerCase().trim());
      const hasLat = cols.some((h) => h.includes("latitude") || h === "lat");
      const hasLng = cols.some(
        (h) => h.includes("longitude") || h === "lng" || h === "lon",
      );
      if (hasLat && hasLng) {
        headerRowIdx = r;
        headers = cols;
        break;
      }
    }

    if (headerRowIdx === -1) {
      throw new Error(
        "Baris header (latitude & longitude) tidak ditemukan di 15 baris pertama.",
      );
    }

    const idx = {
      name: headers.findIndex((h) => h.includes("name")),
      category: headers.findIndex((h) => h.includes("category")),
      address: headers.findIndex((h) => h.includes("address")),
      rating: headers.findIndex((h) => h.includes("rating")),
      lng: headers.findIndex(
        (h) => h.includes("longitude") || h === "lng" || h === "lon",
      ),
      lat: headers.findIndex((h) => h.includes("latitude") || h === "lat"),
    };

    const list = [];
    const seenKeys = new Set();

    for (let i = headerRowIdx + 1; i < rows.length; i++) {
      const cols = parseCSVLine(rows[i]);
      const name = (cols[idx.name !== -1 ? idx.name : 0] || "").trim();
      const rawLat = (cols[idx.lat] || "").replace(",", ".").trim();
      const rawLng = (cols[idx.lng] || "").replace(",", ".").trim();
      const mLat = parseFloat(rawLat);
      const mLng = parseFloat(rawLng);

      if (!name || isNaN(mLat) || isNaN(mLng)) continue;

      // DEDUPLIKASI 1: Nama sama + koordinat identik (dibulatkan 5 desimal ~1 meter)
      const normalizedName = name.toLowerCase().replace(/\s+/g, " ");
      const key = `${normalizedName}|${mLat.toFixed(5)}|${mLng.toFixed(5)}`;
      if (seenKeys.has(key)) continue;

      // DEDUPLIKASI 2: Jika nama sama & jaraknya sangat berdekatan (< 25 meter)
      const isDuplicate = list.some(
        (existing) =>
          existing.name.toLowerCase().replace(/\s+/g, " ") === normalizedName &&
          getDistance(existing.lat, existing.lng, mLat, mLng) < 25,
      );
      if (isDuplicate) continue;

      seenKeys.add(key);

      const isMusholla =
        /musholla|mushola|musala|musolla|musollah|langgar|surau/.test(
          normalizedName,
        );
      const dist = getDistance(lat, lng, mLat, mLng);
      const rating = idx.rating !== -1 ? (cols[idx.rating] || "").trim() : "";
      const address =
        idx.address !== -1 ? (cols[idx.address] || "").trim() : "";

      list.push({
        id: `sheet-${i}`,
        name,
        category: isMusholla ? "Musholla" : "Masjid",
        address: rating ? `⭐ ${rating} • ${address}` : address,
        lat: mLat,
        lng: mLng,
        distance: dist,
        distanceText: formatDistance(dist),
      });
    }

    if (list.length === 0) {
      throw new Error(
        "Data baris tidak ada yang punya koordinat lat/lng valid.",
      );
    }

    list.sort((a, b) => a.distance - b.distance);
    const nearest = list.slice(0, 40);

    mosques.value = nearest;
    renderMosqueMarkers(nearest);
  } catch (err) {
    console.error("Gagal memuat data dari Google Sheet:", err);
    if (!isSilent) {
      errorMsg.value = err.message;
    }
  } finally {
    if (!isSilent) {
      loading.value = false;
    }
  }
}

function renderMosqueMarkers(list) {
  mosqueMarkers.value.forEach((m) => map.value.removeLayer(m));
  mosqueMarkers.value = [];

  const pinIcon = L.divIcon({
    className: "custom-mosque-pin",
    html: `<div class="mosque-pin-badge">🕌</div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 34],
  });

  list.forEach((item) => {
    const marker = L.marker([item.lat, item.lng], { icon: pinIcon })
      .addTo(map.value)
      .on("click", () => selectMosqueAndRoute(item));
    mosqueMarkers.value.push(marker);
  });
}

async function selectMosqueAndRoute(item) {
  selectedMosque.value = item;
  isNavigating.value = true;
  await drawRoute(item);
}

async function drawRoute(dest) {
  if (!map.value) return;
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${userCoords.value.lng},${userCoords.value.lat};${dest.lng},${dest.lat}?overview=full&geometries=geojson`;
    const res = await fetch(url);
    const data = await res.json();

    if (data.routes && data.routes.length > 0) {
      const route = data.routes[0];
      const coords = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
      // Ambil titik rute sedikit di depan untuk penunjuk arah hadap
      if (coords.length > 2) {
        nextRoutePoint.value = { lat: coords[2][0], lng: coords[2][1] };
      } else {
        nextRoutePoint.value = { lat: dest.lat, lng: dest.lng };
      }
      if (isHeadingMode.value) {
        updateMapHeading();
      }

      const alreadyFitted = routeLayer.value?._fitted;
      if (routeLayer.value) {
        map.value.removeLayer(routeLayer.value);
      }

      routeLayer.value = L.polyline(coords, {
        color: "#00AA13",
        weight: 6,
        opacity: 0.95,
        lineJoin: "round",
      }).addTo(map.value);

      routeInfo.value = {
        distance: formatDistance(route.distance),
        duration: `${Math.max(1, Math.round(route.duration / 60))} mnt`,
      };

      if (!alreadyFitted) {
        map.value.fitBounds(routeLayer.value.getBounds(), {
          paddingTopLeft: [40, 120],
          paddingBottomRight: [40, 110],
        });
      }
      routeLayer.value._fitted = true;
    }
  } catch (err) {
    console.error("Gagal menggambar rute:", err);
  }
}

function exitNavigation() {
  is3DView.value = false;
  if (userMarker.value) userMarker.value.setOpacity(1);
  isHeadingMode.value = false;
  mapRotation.value = 0;
  nextRoutePoint.value = null;
  isNavigating.value = false;
  routeInfo.value = null;
  if (routeLayer.value) {
    map.value.removeLayer(routeLayer.value);
    routeLayer.value = null;
  }
  map.value.setView([userCoords.value.lat, userCoords.value.lng], 15);
}

// State tambahan untuk mode putar peta & kompas
const isHeadingMode = ref(false);
const mapRotation = ref(0); // derajat (0 = Utara di atas)
const nextRoutePoint = ref(null); // titik belokan/arah tujuan berikutnya

// Hitung sudut arah (bearing) dari titik A ke B dalam derajat (0-360)
function getBearing(lat1, lon1, lat2, lon2) {
  const toRad = (d) => (d * Math.PI) / 180;
  const toDeg = (r) => (r * 180) / Math.PI;
  const dLon = toRad(lon2 - lon1);
  const y = Math.sin(dLon) * Math.cos(toRad(lat2));
  const x =
    Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) -
    Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(dLon);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

// Ganti computed mapTransformStyle di <script setup>
const mapTransformStyle = computed(() => {
  const rot = isHeadingMode.value ? -mapRotation.value : 0;

  if (is3DView.value) {
    return {
      transform: `perspective(650px) rotateX(62deg) rotateZ(${rot}deg) scale(1.45)`,
      transformOrigin: "center 68%",
    };
  }

  return {
    transform: `rotateZ(${rot}deg)`,
    transformOrigin: "center center",
  };
});

// Aktifkan/matikan mode peta berputar ke arah tujuan
function toggleHeadingMode() {
  if (!isHeadingMode.value) {
    isHeadingMode.value = true;
    updateMapHeading();
    if (map.value) {
      map.value.setView([userCoords.value.lat, userCoords.value.lng], 17, {
        animate: true,
      });
      setTimeout(() => {
        if (map.value) map.value.invalidateSize();
      }, 200);
    }
  } else {
    isHeadingMode.value = false;
    mapRotation.value = 0;
    if (map.value) {
      setTimeout(() => {
        if (map.value) map.value.invalidateSize();
      }, 200);
    }
  }
}

function updateMapHeading() {
  if (!isHeadingMode.value) return;

  // Prioritaskan arah ke titik rute berikutnya (jika sedang navigasi)
  if (isNavigating.value && selectedMosque.value) {
    const target = nextRoutePoint.value || selectedMosque.value;
    mapRotation.value = getBearing(
      userCoords.value.lat,
      userCoords.value.lng,
      target.lat,
      target.lng,
    );
  }
}

// Klik tombol GPS kanan bawah: pusatkan ke titik kita + putar peta ke tujuan
function recenterMap() {
  if (!map.value) return;

  if (isNavigating.value && selectedMosque.value) {
    toggleHeadingMode();
  } else {
    map.value.setView([userCoords.value.lat, userCoords.value.lng], 17, {
      animate: true,
    });
  }
}

function handleBack() {
  if (isNavigating.value) {
    exitNavigation();
  } else {
    router.back();
  }
}

function handleVisibilityChange() {
  if (document.visibilityState === "visible") {
    fetchNearbyMosques(userCoords.value.lat, userCoords.value.lng, true);
  }
}

onMounted(() => {
  initMap();
  startLiveTracking();

  // Tarik ulang data Sheet otomatis setiap 30 detik secara silent (tanpa loading kedip)
  syncTimer.value = setInterval(() => {
    fetchNearbyMosques(userCoords.value.lat, userCoords.value.lng, true);
  }, 30000);

  document.addEventListener("visibilitychange", handleVisibilityChange);
});

onBeforeUnmount(() => {
  if (watchId.value !== null && navigator.geolocation) {
    navigator.geolocation.clearWatch(watchId.value);
  }
  if (syncTimer.value) {
    clearInterval(syncTimer.value);
    syncTimer.value = null;
  }
  document.removeEventListener("visibilitychange", handleVisibilityChange);
});

const is3DView = ref(false);

function toggle3DView() {
  is3DView.value = !is3DView.value;

  if (is3DView.value) {
    // Sembunyikan marker kecil di peta (digantikan overlay besar di depan layar)
    if (userMarker.value) userMarker.value.setOpacity(0);

    // Aktifkan rotasi arah tujuan & perbesar zoom agar jalan terlihat lebar
    if (isNavigating.value && selectedMosque.value) {
      isHeadingMode.value = true;
      updateMapHeading();
    }
    if (map.value) {
      map.value.setView([userCoords.value.lat, userCoords.value.lng], 18, {
        animate: true,
      });
    }
  } else {
    // Tampilkan lagi marker kecil di peta saat kembali ke mode 2D
    if (userMarker.value) userMarker.value.setOpacity(1);
    isHeadingMode.value = false;
    mapRotation.value = 0;
  }

  setTimeout(() => {
    if (map.value) map.value.invalidateSize();
  }, 350);
}
</script>

<style scoped>
.mosque-page {
  position: fixed;
  inset: 0;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  height: 100dvh;
  overflow: hidden;
  background: #f1f5f9;
  z-index: 100;
}

.map-rotator {
  position: absolute;
  top: -30%;
  left: -30%;
  width: 160%;
  height: 160%;
  z-index: 1;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  transform-origin: center center;
}

.map-container {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

/* Widget Kompas (U / T / S / B) */
.compass-widget {
  position: absolute;
  top: 112px;
  right: 16px;
  z-index: 25;
  width: 48px;
  height: 48px;
  border-radius: 999px;
  background: #ffffff;
  border: 2px solid #e2e8f0;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.16);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
}

.compass-widget.active {
  border-color: #00aa13;
}

.compass-dial {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.c-dir {
  position: absolute;
  font-size: 9px;
  font-weight: 800;
  color: #475569;
  line-height: 1;
}

.c-n {
  top: 4px;
  left: 50%;
  transform: translateX(-50%);
  color: #dc2626;
}
.c-s {
  bottom: 4px;
  left: 50%;
  transform: translateX(-50%);
}
.c-e {
  right: 5px;
  top: 50%;
  transform: translateY(-50%);
}
.c-w {
  left: 5px;
  top: 50%;
  transform: translateY(-50%);
}

.compass-needle {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-bottom: 10px solid #dc2626;
  transform: translate(-50%, -85%);
}

/* Header Card Mode Rute */
.route-header-card {
  position: absolute;
  top: 16px;
  left: 16px;
  right: 16px;
  z-index: 20;
  background: #ffffff;
  border-radius: 16px;
  padding: 12px 14px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.14);
  display: flex;
  align-items: center;
  gap: 12px;
}

.route-points {
  flex: 1;
  min-width: 0;
}

.route-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.route-divider {
  height: 1px;
  background: #e2e8f0;
  margin: 8px 0 8px 26px;
}

.dot-origin {
  width: 18px;
  height: 18px;
  border-radius: 999px;
  background: #00aa13;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.dot-dest {
  width: 16px;
  height: 16px;
  border-radius: 999px;
  border: 4px solid #f97316;
  background: #ffffff;
  flex-shrink: 0;
}

.route-text {
  font-size: 13px;
  color: #1e293b;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.btn-edit-route {
  border: 1.5px solid #00aa13;
  color: #00aa13;
  background: #ffffff;
  border-radius: 999px;
  padding: 5px 14px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

/* Floating Circle Buttons */
.fab-circle {
  position: absolute;
  z-index: 30;
  width: 44px;
  height: 44px;
  border-radius: 999px;
  background: #ffffff;
  color: #0f172a;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.16);
  cursor: pointer;
  bottom: 24px;
  transition: bottom 0.25s ease;
}

.fab-circle.with-sheet {
  bottom: calc(44% + 14px);
}

.fab-back {
  left: 16px;
}

.fab-gps {
  right: 16px;
}

.fab-gps.active-track {
  color: #00aa13;
}

/* Pill Info Live Tracking */
.nav-info-pill {
  position: absolute;
  bottom: 24px;
  left: 68px;
  right: 68px;
  z-index: 30;
  background: #0f172a;
  color: #ffffff;
  border-radius: 999px;
  padding: 10px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11.5px;
  white-space: nowrap;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.25);
}

.nav-distance {
  font-weight: 700;
}

.nav-dot {
  margin: 0 4px;
  opacity: 0.6;
}

.nav-badge {
  font-size: 10px;
  font-weight: 600;
  color: #4ade80;
  flex-shrink: 0;
}

/* Bottom Sheet */
.bottom-sheet {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 44dvh;
  z-index: 25;
  background: #ffffff;
  border-radius: 24px 24px 0 0;
  padding: 10px 18px 20px;
  box-shadow: 0 -8px 28px rgba(15, 23, 42, 0.12);
  display: flex;
  flex-direction: column;
}

.sheet-handle {
  width: 40px;
  height: 4px;
  background: #cbd5e1;
  border-radius: 999px;
  margin: 0 auto 12px;
}

.sheet-title {
  font-size: 19px;
  font-weight: 800;
  color: #0f172a;
  margin: 0 0 12px;
}

.search-box {
  display: flex;
  align-items: center;
  gap: 10px;
  border: 1.5px solid #e2e8f0;
  background: #f8fafc;
  border-radius: 999px;
  padding: 10px 14px;
  margin-bottom: 12px;
}

.search-dot {
  width: 14px;
  height: 14px;
  border-radius: 999px;
  border: 4px solid #f97316;
  background: #ffffff;
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 13px;
  color: #0f172a;
}

.status-msg {
  font-size: 13px;
  color: #64748b;
  text-align: center;
  padding: 20px 0;
}

.mosque-list {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.mosque-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 4px;
  border-bottom: 1px solid #f1f5f9;
  cursor: pointer;
}

.mosque-item:active {
  background: #f8fafc;
}

.mosque-icon {
  width: 34px;
  height: 34px;
  border-radius: 999px;
  background: #f1f5f9;
  color: #475569;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 2px;
}

.mosque-detail {
  flex: 1;
  min-width: 0;
}

.mosque-name-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.mosque-name {
  font-size: 14px;
  font-weight: 700;
  color: #0f172a;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mosque-dist {
  font-size: 11px;
  font-weight: 700;
  color: #00aa13;
  flex-shrink: 0;
}

.mosque-address {
  margin: 2px 0 0;
  font-size: 12px;
  color: #64748b;
  line-height: 1.35;
}

/* Custom Markers */
:deep(.custom-user-marker) {
  background: transparent;
  border: none;
}

:deep(.user-char-wrap) {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

:deep(.user-char-img) {
  width: 42px;
  height: 42px;
  object-fit: contain;
  filter: drop-shadow(0 4px 6px rgba(15, 23, 42, 0.35));
  transition: transform 0.25s ease;
}

:deep(.mosque-pin-badge) {
  width: 32px;
  height: 32px;
  background: #ffffff;
  border: 2px solid #00aa13;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.18);
}

.filter-chips {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
}

.chip-btn {
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  color: #475569;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.chip-btn.active {
  background: #00aa13;
  border-color: #00aa13;
  color: #ffffff;
}

/* Efek langit / kabut cakrawala halus saat 3D aktif */
.char-3d-overlay {
  position: absolute;
  left: 50%;
  bottom: 92px;
  transform: translateX(-50%);
  z-index: 18;
  pointer-events: none;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.char-3d-sprite {
  width: 112px;
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 12px 16px rgba(15, 23, 42, 0.45));
  transform-origin: center bottom;
}

.char-3d-sprite.is-walking {
  animation: charWalkBob 1.1s ease-in-out infinite;
}

.char-3d-shadow {
  position: absolute;
  bottom: -4px;
  width: 58px;
  height: 14px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.35);
  filter: blur(5px);
}

@keyframes charWalkBob {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-6px);
  }
}

/* Tombol 3D View di atas tombol Posisi Saya */
.fab-3d {
  right: 16px;
  bottom: 80px;
}

.fab-3d.with-sheet {
  bottom: calc(44% + 70px);
}

.fab-3d.active-3d {
  background: #00aa13;
  color: #ffffff;
}
</style>
