<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { t, locale } from '../i18n.js';

const activeIndex = ref(0);

const tabs = computed(() => t().showcase.tabs);
const active = computed(() => tabs.value[activeIndex.value] || tabs.value[0]);

function selectTab(i) {
  activeIndex.value = i;
}

function preload() {
  for (const tab of tabs.value) {
    const img = new Image();
    img.src = tab.img;
  }
}

onMounted(preload);
watch(locale, () => {
  if (activeIndex.value >= tabs.value.length) activeIndex.value = 0;
  preload();
});
</script>

<template>
  <section id="showcase" class="section showcase" aria-labelledby="showcase-title">
    <div class="container">
      <div class="section-head is-center" v-reveal>
        <p class="eyebrow">{{ t().showcase.eyebrow }}</p>
        <h2 id="showcase-title" class="section-title">{{ t().showcase.title }}</h2>
        <p class="section-lead">{{ t().showcase.lead }}</p>
      </div>

      <div class="showcase-tabs" role="tablist" v-reveal="80">
        <button
          v-for="(tab, i) in tabs"
          :key="tab.id"
          class="showcase-tab"
          :class="{ 'is-active': i === activeIndex }"
          type="button"
          role="tab"
          :aria-selected="i === activeIndex"
          @click="selectTab(i)"
        >
          {{ tab.label }}
        </button>
      </div>

      <div class="showcase-stage" v-reveal="120">
        <div class="showcase-figure" :class="{ 'is-portrait': active.id === 'mobile' }">
          <Transition name="swap" mode="out-in">
            <img :key="active.id + active.img" :src="active.img" :alt="active.label" loading="lazy" />
          </Transition>
        </div>
      </div>

      <Transition name="swap" mode="out-in">
        <p :key="active.id + '-cap'" class="showcase-caption">{{ active.caption }}</p>
      </Transition>
    </div>
  </section>
</template>
