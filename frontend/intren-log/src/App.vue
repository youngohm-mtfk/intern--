<script setup lang="ts">
import HeaderBar from './components/HeaderBar.vue'
import { ref, onMounted } from 'vue'
import Loading from './components/Loading.vue'

const loading = ref(true)
onMounted(()=> setTimeout(()=> loading.value = false, 700))
</script>

<template>
  <div id="app-root">
    <Loading v-if="loading" />
    <HeaderBar />
    <main>
      <router-view />
    </main>
  </div>
</template>

<style>
main{ padding:2rem }
#app-root{ min-height:100vh }
</style>
