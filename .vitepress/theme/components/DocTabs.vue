<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{ tabs: { id: string; label: string }[] }>()
const active = ref(props.tabs[0]?.id)
</script>

<template>
  <div class="doc-tabs">
    <div class="doc-tabs-nav" role="group" aria-label="بخش‌های صفحه">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        :aria-pressed="active === tab.id"
        @click="active = tab.id"
      >
        {{ tab.label }}
      </button>
    </div>
    <div v-for="tab in tabs" v-show="active === tab.id" :key="tab.id" class="doc-tabs-panel">
      <slot :name="tab.id" />
    </div>
  </div>
</template>

<style scoped>
.doc-tabs-nav {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  border-bottom: 1px solid var(--vp-c-divider);
}
.doc-tabs-nav button {
  padding: 10px 12px;
  white-space: nowrap;
  color: var(--vp-c-text-2);
  border-bottom: 2px solid transparent;
}
.doc-tabs-nav button[aria-pressed="true"] {
  color: var(--vp-c-brand-1);
  border-bottom-color: var(--vp-c-brand-1);
  font-weight: 600;
}
.doc-tabs-nav button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: -2px;
}
.doc-tabs-panel {
  padding-top: 8px;
}
</style>
