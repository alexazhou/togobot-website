<script setup>
const props = defineProps({
  name: { type: String, required: true },
});

// 24×24 线性图标；github 为实心品牌标。
const icons = {
  chat:
    '<path d="M3.6 7.2A2.9 2.9 0 0 1 6.5 4.3h7a2.9 2.9 0 0 1 2.9 2.9V11a2.9 2.9 0 0 1-2.9 2.9H10l-3.6 2.9v-2.9h-.3A2.9 2.9 0 0 1 3.6 11z"/><path d="M19.2 8.9a2.2 2.2 0 0 1 2.2 2.2v3a2.2 2.2 0 0 1-2.2 2.2h-.6v2.2l-2.7-2.2"/>',
  org:
    '<rect x="9" y="3.2" width="6" height="3.8" rx="1"/><path d="M12 7v4.6"/><path d="M5.2 11.6h13.6"/><path d="M5.2 11.6v2.2"/><path d="M12 11.6v2.2"/><path d="M18.8 11.6v2.2"/><rect x="2.6" y="13.8" width="5.2" height="4" rx="1"/><rect x="9.4" y="13.8" width="5.2" height="4" rx="1"/><rect x="16.2" y="13.8" width="5.2" height="4" rx="1"/>',
  board:
    '<rect x="3.2" y="4.2" width="5.4" height="15.6" rx="1.4"/><rect x="9.3" y="4.2" width="5.4" height="10.2" rx="1.4"/><rect x="15.4" y="4.2" width="5.4" height="7" rx="1.4"/>',
  memory:
    '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3.4v3.6M14 3.4v3.6M10 17v3.6M14 17v3.6M3.4 10h3.6M3.4 14h3.6M17 10h3.6M17 14h3.6"/>',
  control:
    '<path d="M4 7h8"/><path d="M16 7h4"/><circle cx="14" cy="7" r="2"/><path d="M4 12h2"/><path d="M10 12h10"/><circle cx="8" cy="12" r="2"/><path d="M4 17h10"/><path d="M18 17h2"/><circle cx="16" cy="17" r="2"/>',
  eye:
    '<path d="M2.6 12S6 5.8 12 5.8 21.4 12 21.4 12 18 18.2 12 18.2 2.6 12 2.6 12Z"/><circle cx="12" cy="12" r="2.9"/>',
  desktop:
    '<rect x="2.8" y="4" width="18.4" height="12" rx="2.2"/><path d="M9 20h6"/><path d="M12 16v4"/>',
  phone:
    '<rect x="6.6" y="2.6" width="10.8" height="18.8" rx="2.6"/><path d="M10.4 5.6h3.2"/><path d="M11 18.4h2"/>',
  theme:
    '<circle cx="12" cy="12" r="8.6"/><path d="M12 3.4a8.6 8.6 0 0 1 0 17.2z" fill="currentColor" stroke="none"/>',
  download:
    '<path d="M12 3.6v11"/><path d="M7.6 10.4 12 14.8l4.4-4.4"/><path d="M4.4 17.2v1.6a1.6 1.6 0 0 0 1.6 1.6h12a1.6 1.6 0 0 0 1.6-1.6v-1.6"/>',
  github:
    '<path fill="currentColor" stroke="none" d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.2c-3.2.7-3.88-1.36-3.88-1.36-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.05.78 2.12v3.15c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z"/>',
  globe:
    '<circle cx="12" cy="12" r="8.8"/><path d="M3.4 12h17.2"/><path d="M12 3.2c2.4 2.4 3.7 5.5 3.7 8.8s-1.3 6.4-3.7 8.8c-2.4-2.4-3.7-5.5-3.7-8.8S9.6 5.6 12 3.2Z"/>',
  'arrow-right': '<path d="M4.6 12h14.2"/><path d="M13.4 6.6 18.8 12l-5.4 5.4"/>',
  plus: '<path d="M12 5.4v13.2"/><path d="M5.4 12h13.2"/>',
  check: '<path d="M5 12.6 9.8 17.4 19 7.6"/>',
};
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    v-html="icons[name] || ''"
  />
</template>
