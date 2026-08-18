<script setup lang="ts">
import { Typewriter } from "animal-island-vue";
</script>

<template>
  <section class="home">
    <div class="hero">
      <Typewriter :speed="40">
        <h1>Welcome to Lucas Site</h1>
        <p :style="{ color: 'orange' }">This is the home page.</p>
      </Typewriter>
            <Typewriter :speed="40">
        <h1>Welcome to Lucas Site</h1>
        <p :style="{ color: 'orange' }">This is the home page.</p>
      </Typewriter>
            <Typewriter :speed="40">
        <h1>Welcome to Lucas Site</h1>
        <p :style="{ color: 'orange' }">This is the home page.</p>
      </Typewriter>
            <Typewriter :speed="40">
        <h1>Welcome to Lucas Site</h1>
        <p :style="{ color: 'orange' }">This is the home page.</p>
      </Typewriter>
    </div>
  </section>
</template>

<style scoped>
.home { padding: 2rem; }
.hero { text-align: center; padding: 4rem 2rem; }
.hero h1 { font-size: 2.5rem; margin-bottom: 1rem; }
.hero p { font-size: 1.2rem; color: #666; }
</style>
