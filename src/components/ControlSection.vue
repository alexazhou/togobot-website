<script setup>
import { ref } from 'vue';
import { t } from '../i18n.js';
import { blurStyle } from '../blurPlaceholders.js';
import { webpFor, cdnUrl } from '../imageSources.js';

const shotImg = '/images/cn/active_list.png';
const shotLoaded = ref(false);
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

          <figure class="control-shot" style="margin: 0" :class="{ 'is-loading': !shotLoaded }" :style="blurStyle(shotImg)">
            <picture>
              <source :srcset="webpFor(cdnUrl(shotImg))" type="image/webp" />
              <img
                :src="cdnUrl(shotImg)"
                :alt="t().control.imgAlt"
                width="2480"
                height="1586"
                loading="lazy"
                decoding="async"
                @load="shotLoaded = true"
              />
            </picture>
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>
