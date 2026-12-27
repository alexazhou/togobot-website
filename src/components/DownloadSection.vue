<script setup>
import UiIcon from './UiIcon.vue';
import { t } from '../i18n.js';
import { links } from '../content.js';
import { cdnUrl } from '../imageSources.js';
</script>

<template>
  <section id="download" class="section download" aria-labelledby="download-title">
    <div class="container">
      <div class="cta-card" v-reveal>
        <div class="cta-main">
          <h2 id="download-title">{{ t().download.title }}</h2>
          <p>{{ t().download.lead }}</p>
          <div class="cta-actions">
            <a class="btn btn-primary" :href="links.releases" target="_blank" rel="noopener noreferrer">
              <UiIcon name="download" />
              {{ t().download.primary }}
            </a>
            <a class="btn btn-dark-glass" :href="links.docker" target="_blank" rel="noopener noreferrer">
              {{ t().download.secondary }}
            </a>
            <a class="cta-link" :href="links.repo" target="_blank" rel="noopener noreferrer">
              {{ t().download.tertiary }}
            </a>
          </div>
        </div>

        <div class="cta-community">
          <img
            :src="cdnUrl('/images/wechat.jpg')"
            :alt="t().download.qrAlt"
            width="480"
            height="379"
            loading="lazy"
          />
          <div>
            <h3>{{ t().download.communityTitle }}</h3>
            <p>{{ t().download.communityText }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
