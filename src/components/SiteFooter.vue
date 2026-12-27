<script setup>
import { t } from '../i18n.js';
import { links } from '../content.js';
import { cdnUrl } from '../imageSources.js';

function href(link) {
  // 直接写全 URL 的外链（如社区 Linux.do / V2EX）；其余外链走 content.js 的 links 常量表。
  if (/^https?:\/\//.test(link.href)) return link.href;
  return link.ext ? links[link.href] : link.href;
}
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand-col">
          <a class="footer-brand" href="#top" aria-label="TogoBot">
            <img :src="cdnUrl('/images/logo.png')" alt="" width="30" height="40" loading="lazy" />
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
