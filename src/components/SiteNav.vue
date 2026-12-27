<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import UiIcon from './UiIcon.vue';
import { t, toggleLocale } from '../i18n.js';
import { links } from '../content.js';
import { cdnUrl } from '../imageSources.js';

const scrolled = ref(false);

function onScroll() {
  scrolled.value = window.scrollY > 10;
}

onMounted(() => {
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll);
});
</script>

<template>
  <header class="site-nav" :class="{ 'is-scrolled': scrolled }">
    <div class="container">
      <nav class="nav-shell">
        <a class="nav-brand" href="#top" aria-label="TogoBot">
          <img :src="cdnUrl('/images/logo.png')" alt="" width="30" height="40" />
          <span>TogoBot</span>
        </a>

        <div class="nav-links">
          <a v-for="item in t().nav.links" :key="item.href" class="nav-link" :href="item.href">
            {{ item.label }}
          </a>
        </div>

        <div class="nav-actions">
          <a
            class="nav-ghost"
            :href="links.repo"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="t().nav.github"
          >
            <UiIcon name="github" />
            <span class="nav-ghost-label">{{ t().nav.github }}</span>
          </a>
          <button
            class="nav-ghost nav-lang"
            type="button"
            :aria-label="t().nav.langSwitchLabel"
            @click="toggleLocale"
          >
            <UiIcon name="globe" />
            <span class="nav-ghost-label">{{ t().nav.langSwitch }}</span>
          </button>
          <a class="nav-cta" :href="links.releases" target="_blank" rel="noopener noreferrer">
            <UiIcon name="download" />
            {{ t().nav.download }}
          </a>
        </div>
      </nav>
    </div>
  </header>
</template>
