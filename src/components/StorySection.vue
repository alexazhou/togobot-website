<script setup>
import { t } from '../i18n.js';
import { cdnUrl } from '../imageSources.js';
</script>

<template>
  <section id="story" class="section story" aria-labelledby="story-title">
    <div class="container">
      <div class="story-grid">
        <div class="story-mark" v-reveal>
          <img
            :src="cdnUrl('/images/husky-mark.png')"
            :alt="t().story.imgAlt"
            width="448"
            height="600"
            loading="lazy"
          />
        </div>

        <div class="story-body" v-reveal="100">
          <p class="eyebrow">{{ t().story.eyebrow }}</p>
          <h2 id="story-title" class="section-title">{{ t().story.title }}</h2>
          <p style="margin-top: 18px; margin-bottom: 0">
            <span class="story-badge">{{ t().story.badge }}</span>
          </p>
          <p v-for="para in t().story.paragraphs" :key="para">{{ para }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
