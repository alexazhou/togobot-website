<script setup>
import SiteNav from './components/SiteNav.vue';
import HeroSection from './components/HeroSection.vue';
import ShowcaseSection from './components/ShowcaseSection.vue';
import FeaturesSection from './components/FeaturesSection.vue';
import WorkflowSection from './components/WorkflowSection.vue';
import ControlSection from './components/ControlSection.vue';
import PlatformsSection from './components/PlatformsSection.vue';
import ModelsSection from './components/ModelsSection.vue';
import StorySection from './components/StorySection.vue';
import DownloadSection from './components/DownloadSection.vue';
import FaqSection from './components/FaqSection.vue';
import SiteFooter from './components/SiteFooter.vue';
import { t } from './i18n.js';
</script>

<template>
  <div id="top">
    <a class="skip-link" href="#main">{{ t().skip }}</a>
    <SiteNav />
    <main id="main">
      <HeroSection />
      <ShowcaseSection />
      <FeaturesSection />
      <WorkflowSection />
      <ControlSection />
      <PlatformsSection />
      <ModelsSection />
      <StorySection />
      <DownloadSection />
      <FaqSection />
    </main>
    <SiteFooter />
  </div>
</template>
