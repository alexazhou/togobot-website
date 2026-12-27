<script setup>
import { t } from '../i18n.js';
</script>

<template>
  <section id="control" class="section control" aria-labelledby="control-title">
    <div class="container">
      <div class="control-panel" v-reveal>
        <div class="control-grid">
          <div>
            <p class="eyebrow is-dark">{{ t().control.eyebrow }}</p>
            <h2 id="control-title" class="section-title">{{ t().control.title }}</h2>
            <p class="control-lead">{{ t().control.lead }}</p>

            <ul class="control-list">
              <li v-for="b in t().control.bullets" :key="b">{{ b }}</li>
            </ul>
          </div>

          <figure class="control-shot" style="margin: 0">
            <img
              src="/images/cn/active_list.png"
              :alt="t().control.imgAlt"
              width="1400"
              height="895"
              loading="lazy"
            />
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>
