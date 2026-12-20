import { createApp } from 'vue';
import App from './App.vue';
import { reveal } from './directives/reveal.js';
import { initI18n } from './i18n.js';
import './styles/main.css';

initI18n();

createApp(App).directive('reveal', reveal).mount('#app');
