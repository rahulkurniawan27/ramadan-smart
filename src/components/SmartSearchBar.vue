<template>
  <div class="smart-search-wrap relative w-full">
    <div class="relative flex items-center">
      <input
        :value="modelValue"
        @input="onInput"
        @focus="isFocused = true"
        @blur="handleBlur"
        type="text"
        :placeholder="placeholder"
        class="w-full pl-4 pr-9 py-2.5 rounded-2xl bg-white text-slate-800 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-ramadan-gold/50"
      />
      <button
        v-if="modelValue"
        type="button"
        @mousedown.prevent="clearSearch"
        aria-label="Hapus pencarian"
        class="absolute right-3 w-5 h-5 rounded-full bg-slate-200 text-slate-600 text-xs flex items-center justify-center"
      >
        ×
      </button>
    </div>

    <!-- Dropdown Live Suggestion (muncul mulai 3 huruf) -->
    <div
      v-if="showSuggestions"
      class="absolute left-0 right-0 mt-1.5 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50 max-h-60 overflow-y-auto"
    >
      <div
        v-if="suggestions.length === 0"
        class="px-4 py-3 text-xs text-slate-400 text-center"
      >
        Tidak ada saran untuk “{{ modelValue }}”
      </div>

      <button
        v-for="(item, idx) in suggestions"
        :key="item[itemKey] ?? idx"
        type="button"
        @mousedown.prevent="selectItem(item)"
        class="w-full px-4 py-2.5 text-left hover:bg-teal-50 border-b border-slate-50 last:border-b-0 flex items-center justify-between gap-2 transition"
      >
        <div class="min-w-0">
          <p class="text-xs font-bold text-slate-800 truncate">
            {{ getLabel(item) }}
          </p>
          <p v-if="getSublabel" class="text-[10px] text-slate-500 truncate">
            {{ getSublabel(item) }}
          </p>
        </div>
        <span class="text-[10px] font-semibold text-ramadan-teal shrink-0">
          Pilih
        </span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { fuzzyFilter } from "../services/fuzzySearch";

const props = defineProps({
  modelValue: { type: String, default: "" },
  items: { type: Array, default: () => [] },
  placeholder: { type: String, default: "Cari..." },
  itemKey: { type: String, default: "id" },
  getLabel: { type: Function, required: true },
  getSublabel: { type: Function, default: null },
  getSearchText: { type: Function, default: null },
  minChars: { type: Number, default: 3 },
  maxSuggestions: { type: Number, default: 6 },
});

const emit = defineEmits(["update:modelValue", "select"]);

const isFocused = ref(false);

const suggestions = computed(() => {
  const q = props.modelValue.trim();
  if (q.length < props.minChars) return [];
  const textFn = props.getSearchText || props.getLabel;
  return fuzzyFilter(props.items, q, textFn).slice(0, props.maxSuggestions);
});

const showSuggestions = computed(
  () => isFocused.value && props.modelValue.trim().length >= props.minChars,
);

function onInput(e) {
  emit("update:modelValue", e.target.value);
}

function selectItem(item) {
  emit("update:modelValue", props.getLabel(item));
  emit("select", item);
  isFocused.value = false;
}

function clearSearch() {
  emit("update:modelValue", "");
  isFocused.value = false;
}

function handleBlur() {
  // Tunda sebentar agar event click/mousedown item sempat jalan
  setTimeout(() => {
    isFocused.value = false;
  }, 150);
}
</script>
