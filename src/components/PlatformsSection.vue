<script setup>
import { ref } from 'vue';
import UiIcon from './UiIcon.vue';
import { t } from '../i18n.js';
import { links } from '../content.js';

const copiedKey = ref('');
let copyTimer = null;

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (e) {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

async function copy(key, text) {
  let ok = false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      ok = true;
    }
  } catch (e) {
    ok = false;
  }
  if (!ok) ok = fallbackCopy(text);
  if (!ok) return;
  copiedKey.value = key;
  if (copyTimer) clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    copiedKey.value = '';
  }, 1800);
}
</script>

<template>
  <section id="platforms" class="section platforms" aria-labelledby="platforms-title">
    <div class="container">
      <div class="section-head" v-reveal>
        <p class="eyebrow">{{ t().platforms.eyebrow }}</p>
        <h2 id="platforms-title" class="section-title">{{ t().platforms.title }}</h2>
        <p class="section-lead">{{ t().platforms.lead }}</p>
      </div>

      <div class="platform-grid">
        <article
          v-for="(item, i) in t().platforms.items"
          :key="item.id"
          class="platform-card"
          v-reveal="i * 70"
        >
          <div class="feature-icon">
            <UiIcon :name="item.icon" />
          </div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
          <ul>
            <li v-for="b in item.bullets" :key="b">{{ b }}</li>
          </ul>
          <a
            v-if="item.cta && item.href"
            class="btn btn-ghost btn-sm"
            :href="links[item.href]"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ item.cta }}
            <UiIcon name="arrow-right" />
          </a>
        </article>
      </div>

      <div class="deploy-grid">
        <article class="code-card" v-reveal>
          <h3>{{ t().platforms.docker.title }}</h3>
          <p>{{ t().platforms.docker.text }}</p>
          <div class="code-wrap">
            <pre class="code-block">{{ t().platforms.docker.code }}</pre>
            <button
              class="copy-btn"
              :class="{ 'is-done': copiedKey === 'docker' }"
              type="button"
              @click="copy('docker', t().platforms.docker.code)"
            >{{ copiedKey === 'docker' ? t().platforms.copied : t().platforms.copy }}</button>
          </div>
          <p class="code-note">{{ t().platforms.docker.note }}</p>
          <a class="btn btn-sm btn-dark-glass" :href="links.docker" target="_blank" rel="noopener noreferrer">
            {{ t().platforms.docker.cta }}
            <UiIcon name="arrow-right" />
          </a>
        </article>

        <article class="code-card" v-reveal="90">
          <h3>{{ t().platforms.source.title }}</h3>
          <p>{{ t().platforms.source.text }}</p>
          <div class="code-wrap">
            <pre class="code-block">{{ t().platforms.source.code }}</pre>
            <button
              class="copy-btn"
              :class="{ 'is-done': copiedKey === 'source' }"
              type="button"
              @click="copy('source', t().platforms.source.code)"
            >{{ copiedKey === 'source' ? t().platforms.copied : t().platforms.copy }}</button>
          </div>
          <a class="btn btn-sm btn-dark-glass" :href="links.repo" target="_blank" rel="noopener noreferrer">
            {{ t().platforms.source.cta }}
            <UiIcon name="arrow-right" />
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
