<script setup>
import { t } from '../i18n.js';
</script>

<template>
  <section id="how" class="section band-soft workflow" aria-labelledby="workflow-title">
    <div class="container">
      <div class="section-head is-center" v-reveal>
        <p class="eyebrow">{{ t().workflow.eyebrow }}</p>
        <h2 id="workflow-title" class="section-title">{{ t().workflow.title }}</h2>
      </div>

      <ol class="steps" style="list-style: none; padding: 0">
        <li
          v-for="(step, i) in t().workflow.steps"
          :key="step.no"
          class="step"
          v-reveal="i * 90"
        >
          <span class="step-no">{{ step.no }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </li>
      </ol>

      <p class="workflow-note" v-reveal="120">{{ t().workflow.note }}</p>
    </div>
  </section>
</template>
