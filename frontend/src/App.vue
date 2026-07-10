<script setup lang="ts">
import { ref } from 'vue'
import HeaderBar from './components/HeaderBar.vue'
import Loading from './components/Loading.vue'

// Show the splash on every hard load, then fade it out and reveal the app.
const loading = ref(true)
function onLoadingDone() {
  loading.value = false
}
</script>

<template>
  <!-- Splash screen: fades itself out (see Loading.vue), then this
       Transition cross-fades it away entirely so it unmounts cleanly. -->
  <Transition name="splash-fade">
    <Loading v-if="loading" @done="onLoadingDone" />
  </Transition>

  <div v-show="!loading" class="app-shell">
    <HeaderBar />
    <main class="container">
      <!-- mode="out-in" waits for the leaving page to fade out before the
           new one fades in, so text never overlaps or pops in abruptly. -->
      <RouterView v-slot="{ Component, route }">
        <Transition name="page-fade" mode="out-in">
          <component :is="Component" :key="route.path" />
        </Transition>
      </RouterView>
    </main>
  </div>
</template>

<style scoped>
.app-shell{ min-height:100vh }
.container{
  max-width:1080px;
  margin:0 auto;
  padding:0 2rem 3rem;
}
@media (max-width:640px){
  .container{ padding:0 1.1rem 2rem }
}

/* Splash overlay leaving: quick, soft cross-fade + blur so it feels like
   a curtain lifting rather than a hard cut. */
.splash-fade-leave-active{ transition:opacity .45s ease, filter .45s ease }
.splash-fade-leave-to{ opacity:0; filter:blur(6px) }

/* Page-to-page transitions: gentle fade + rise, matching the "rise"
   keyframes already used across Home/Team/MemberDetail so the whole
   app feels consistent. */
.page-fade-enter-active{ transition:opacity .32s ease, transform .32s ease }
.page-fade-leave-active{ transition:opacity .18s ease, transform .18s ease }
.page-fade-enter-from{ opacity:0; transform:translateY(10px) }
.page-fade-leave-to{ opacity:0; transform:translateY(-6px) }

@media (prefers-reduced-motion: reduce){
  .splash-fade-leave-active,
  .page-fade-enter-active,
  .page-fade-leave-active{ transition:none }
}
</style>