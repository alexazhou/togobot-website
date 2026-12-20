<script setup>
import { t } from '../i18n.js';
import { links } from '../content.js';

function href(link) {
  return link.ext ? links[link.href] : link.href;
}
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand-col">
          <a class="footer-brand" href="#top" aria-label="TogoBot">
            <img src="/images/logo.png" alt="" width="30" height="40" loading="lazy" />
            <span>TogoBot</span>
          </a>
          <p class="footer-tagline">{{ t().footer.tagline }}</p>
        </div>

        <div v-for="col in t().footer.cols" :key="col.title">
          <h4 class="footer-col-title">{{ col.title }}</h4>
          <ul class="footer-links">
            <li v-for="link in col.links" :key="link.label">
              <a
                :href="href(link)"
                :target="link.ext ? '_blank' : undefined"
                :rel="link.ext ? 'noopener noreferrer' : undefined"
              >{{ link.label }}</a>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>{{ t().footer.copyright }} · {{ t().footer.disclaimer }}</span>
        <span class="footer-meta">
          <a :href="links.license" target="_blank" rel="noopener noreferrer">{{ t().footer.license }}</a>
          <a :href="links.privacy" target="_blank" rel="noopener noreferrer">{{ t().footer.privacy }}</a>
        </span>
      </div>
    </div>
  </footer>
</template>
