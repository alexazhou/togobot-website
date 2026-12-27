<script setup>
import { ref } from 'vue';
import UiIcon from './UiIcon.vue';
import { t } from '../i18n.js';
import { links } from '../content.js';
import { blurStyle } from '../blurPlaceholders.js';
import { webpFor, cdnUrl } from '../imageSources.js';

const heroImg = '/images/hero-team.png';
const heroLoaded = ref(false);
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="container">
      <div class="hero-inner">
        <p class="hero-badge" v-reveal>
          <span class="dot"></span>
          {{ t().hero.badge }}
        </p>

        <h1 id="hero-title" class="hero-title" v-reveal="60">
          <span class="line">{{ t().hero.title1 }}</span>
          <span class="line"><span class="accent">{{ t().hero.title2 }}</span></span>
        </h1>

        <p class="hero-lead" v-reveal="140">{{ t().hero.lead }}</p>

        <div class="hero-actions" v-reveal="200">
          <a class="btn btn-primary" :href="links.releases" target="_blank" rel="noopener noreferrer">
            <UiIcon name="download" />
            {{ t().hero.primary }}
          </a>
          <a class="btn btn-ghost" :href="links.repo" target="_blank" rel="noopener noreferrer">
            <UiIcon name="github" />
            {{ t().hero.secondary }}
          </a>
        </div>

        <ul class="hero-meta" v-reveal="260">
          <li v-for="m in t().hero.meta" :key="m">{{ m }}</li>
        </ul>
      </div>

      <div class="hero-art" v-reveal="180">
        <div class="hero-art-frame" :class="{ 'is-loading': !heroLoaded }" :style="blurStyle(heroImg)">
          <picture>
            <source :srcset="webpFor(cdnUrl(heroImg))" type="image/webp" />
            <img
              :src="cdnUrl(heroImg)"
              :alt="t().hero.artAlt"
              width="1408"
              height="768"
              fetchpriority="high"
              decoding="async"
              @load="heroLoaded = true"
            />
          </picture>
        </div>
        <span
          v-for="(chip, i) in t().hero.chips"
          :key="chip"
          class="hero-chip"
          :class="`c${i + 1}`"
          aria-hidden="true"
        >{{ chip }}</span>
      </div>
    </div>
  </section>
</template>
