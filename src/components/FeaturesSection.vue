<script setup>
import UiIcon from './UiIcon.vue';
import { t } from '../i18n.js';
</script>

<template>
  <section id="features" class="section features" aria-labelledby="features-title">
    <div class="container">
      <div class="section-head is-center" v-reveal>
        <p class="eyebrow">{{ t().features.eyebrow }}</p>
        <h2 id="features-title" class="section-title">{{ t().features.title }}</h2>
        <p class="section-lead">{{ t().features.lead }}</p>
      </div>

      <div class="features-grid">
        <article
          v-for="(item, i) in t().features.items"
          :key="item.title"
          class="feature-card"
          v-reveal="(i % 3) * 70"
        >
          <div class="feature-icon">
            <UiIcon :name="item.icon" />
          </div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>

      <p class="more-title" v-reveal>{{ t().features.moreTitle }}</p>
      <ul class="more-chips" v-reveal="60">
        <li v-for="chip in t().features.more" :key="chip" class="chip">{{ chip }}</li>
      </ul>
    </div>
  </section>
</template>
