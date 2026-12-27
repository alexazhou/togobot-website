<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import UiIcon from './UiIcon.vue';
import { t } from '../i18n.js';
import { links } from '../content.js';
import { cdnUrl } from '../imageSources.js';

// 微信二维码：默认展示尺寸偏小不好扫，点击可放大查看
const qrOpen = ref(false);
const qrSrc = cdnUrl('/images/wechat.jpg');

function openQr() {
  qrOpen.value = true;
}

function closeQr() {
  qrOpen.value = false;
}

function onKeydown(e) {
  if (e.key === 'Escape') qrOpen.value = false;
}

onMounted(() => window.addEventListener('keydown', onKeydown));
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown));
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
          <button
            type="button"
            class="cta-qr-btn"
            :aria-label="t().download.qrHint"
            :title="t().download.qrHint"
            @click="openQr"
          >
            <img
              :src="qrSrc"
              :alt="t().download.qrAlt"
              width="828"
              height="638"
              loading="lazy"
            />
            <span class="cta-qr-hint">{{ t().download.qrHint }}</span>
          </button>
          <div>
            <h3>{{ t().download.communityTitle }}</h3>
            <p>{{ t().download.communityText }}</p>
          </div>
        </div>
      </div>
    </div>

    <Teleport to="body">
      <div v-if="qrOpen" class="qr-modal" role="dialog" aria-modal="true" @click="closeQr">
        <figure class="qr-modal-card" @click.stop>
          <img :src="qrSrc" :alt="t().download.qrAlt" width="828" height="638" />
          <figcaption>{{ t().download.communityTitle }}</figcaption>
          <button type="button" class="qr-modal-close" :aria-label="t().download.qrClose" @click="closeQr">
            &times;
          </button>
        </figure>
      </div>
    </Teleport>
  </section>
</template>
