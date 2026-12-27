<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import { t, locale } from '../i18n.js';
import { blurStyle, dimsFor } from '../blurPlaceholders.js';
import { webpFor, cdnUrl } from '../imageSources.js';

const activeIndex = ref(0);
// 已加载完成的图片 src 集合：未加载完时 figure 显示模糊占位（is-loading → img opacity 0）
const loadedSrcs = ref({});

function onImgLoad(src) {
  loadedSrcs.value[src] = true;
}

const tabs = computed(() => t().showcase.tabs);
const active = computed(() => tabs.value[activeIndex.value] || tabs.value[0]);
const activeDims = computed(() => dimsFor(active.value.img) || []);

function selectTab(i) {
  activeIndex.value = i;
}

// 预加载走 WebP 源（与 <picture> 选中的源一致），避免把不会被显示的 PNG 也拉一遍
function preload() {
  for (const tab of tabs.value) {
    const img = new Image();
    img.src = webpFor(cdnUrl(tab.img));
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
        <div
          class="showcase-figure"
          :class="{ 'is-portrait': active.id === 'mobile', 'is-loading': !loadedSrcs[active.img] }"
          :style="blurStyle(active.img)"
        >
          <Transition name="swap" mode="out-in">
            <picture :key="active.id + active.img">
              <source :srcset="webpFor(cdnUrl(active.img))" type="image/webp" />
              <img
                :src="cdnUrl(active.img)"
                :alt="active.label"
                :width="activeDims[0]"
                :height="activeDims[1]"
                loading="lazy"
                decoding="async"
                @load="onImgLoad(active.img)"
              />
            </picture>
          </Transition>
        </div>
      </div>

      <Transition name="swap" mode="out-in">
        <p :key="active.id + '-cap'" class="showcase-caption">{{ active.caption }}</p>
      </Transition>
    </div>
  </section>
</template>
