<script setup>
import { ref } from 'vue';
import UiIcon from './UiIcon.vue';
import { t } from '../i18n.js';

const openIndex = ref(0);

function toggle(i) {
  openIndex.value = openIndex.value === i ? -1 : i;
}
</script>

<template>
  <section id="faq" class="section faq" aria-labelledby="faq-title">
    <div class="container">
      <div class="section-head is-center" v-reveal>
        <p class="eyebrow">{{ t().faq.eyebrow }}</p>
        <h2 id="faq-title" class="section-title">{{ t().faq.title }}</h2>
      </div>

      <div class="faq-list" v-reveal="80">
        <div
          v-for="(item, i) in t().faq.items"
          :key="item.q"
          class="faq-item"
          :class="{ 'is-open': openIndex === i }"
        >
          <h3 style="margin: 0">
            <button
              :id="`faq-q-${i}`"
              class="faq-q"
              type="button"
              :aria-expanded="openIndex === i"
              :aria-controls="`faq-a-${i}`"
              @click="toggle(i)"
            >
              <span>{{ item.q }}</span>
              <span class="faq-icon"><UiIcon name="plus" /></span>
            </button>
          </h3>
          <div :id="`faq-a-${i}`" class="faq-a" role="region" :aria-labelledby="`faq-q-${i}`">
            <div class="faq-a-inner">
              <p>{{ item.a }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
