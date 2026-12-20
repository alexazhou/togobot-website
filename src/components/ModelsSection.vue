<script setup>
import { t } from '../i18n.js';
</script>

<template>
  <section id="models" class="section models" aria-labelledby="models-title">
    <div class="container">
      <div class="models-grid">
        <div v-reveal>
          <p class="eyebrow">{{ t().models.eyebrow }}</p>
          <h2 id="models-title" class="section-title">{{ t().models.title }}</h2>
          <p class="section-lead">{{ t().models.lead }}</p>

          <div class="model-points">
            <div v-for="p in t().models.points" :key="p.title" class="model-point">
              <h3>{{ p.title }}</h3>
              <p>{{ p.text }}</p>
            </div>
          </div>
        </div>

        <div class="providers-card" v-reveal="110">
          <p class="providers-title">{{ t().models.providersTitle }}</p>
          <ul class="providers" style="list-style: none; padding: 0; margin: 0">
            <li v-for="p in t().models.providers" :key="p" class="provider">{{ p }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
