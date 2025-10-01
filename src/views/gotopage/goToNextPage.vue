<template>
  <div class="wrap">
    <iframe ref="iframe" :src="htmlSrc" width="100%" height="100%" frameborder="0"></iframe>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router'; // Importing useRouter

const router = useRouter(); // Using useRouter hook
const htmlSrc = '/public/firework/firework.html'; // Static path for HTML source

const goBack = () => {
  router.push('/main/storyline');
};

onMounted(() => { // Corrected syntax for onMounted
  setTimeout(() => {
    goBack();
  }, 10000); // Redirects after 5 seconds
});
</script>

<style>
.wrap {
  height: 800px; /* Ensuring wrap has a reasonable height */
  overflow: hidden; /* Hiding overflow if needed */
}
</style>
