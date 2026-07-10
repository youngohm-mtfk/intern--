<script setup lang="ts">
import { ref, onMounted } from 'vue'

// Emits 'done' once the intro sequence has fully played, so a parent
// (App.vue) can swap this overlay out for the real content.
const emit = defineEmits<{ done: [] }>()

const progress = ref(0)
const ready = ref(false)

onMounted(() => {
  // Animate a believable progress fill, then hold briefly on 100%
  // before telling the parent we're done. Two-stage easing (fast, then
  // a slower finish) reads more natural than a linear fill.
  const start = performance.now()
  const duration = 1100

  function tick(now: number) {
    const t = Math.min(1, (now - start) / duration)
    const eased = t < 0.7 ? t * 1.15 : 0.805 + (t - 0.7) * 0.65
    progress.value = Math.min(100, Math.round(eased * 100))
    if (t < 1) {
      requestAnimationFrame(tick)
    } else {
      ready.value = true
      setTimeout(() => emit('done'), 260)
    }
  }
  requestAnimationFrame(tick)
})
</script>

<template>
  <div class="loading-overlay" :class="{ ready }">
    <div class="glow"></div>

    <div class="mark">
      <div class="logo-square">IT</div>
    </div>

    <div class="brand">
      <span class="word w1">INFORMATION</span>
      <span class="word w2 pink">TECH</span>
    </div>

    <div class="bar-track">
      <div class="bar-fill" :style="{ width: progress + '%' }"></div>
    </div>
    <div class="pct">{{ progress }}%</div>
  </div>
</template>

<style scoped>
.loading-overlay{
  position:fixed; inset:0;
  display:flex; flex-direction:column; align-items:center; justify-content:center;
  background:
    radial-gradient(ellipse 900px 480px at 50% -6%, rgba(214,20,110,0.18), transparent 62%),
    #0a0708;
  z-index:9999;
  color:#fff;
  font-family:'Kanit', 'Inter', sans-serif;
  overflow:hidden;
}

.glow{
  position:absolute;
  width:520px; height:520px;
  border-radius:50%;
  background:radial-gradient(circle, rgba(255,45,140,0.16) 0%, transparent 70%);
  filter:blur(10px);
  animation:breathe 3.2s ease-in-out infinite;
}

.mark{ margin-bottom:1.4rem; animation:rise .55s cubic-bezier(.2,.7,.2,1) both }
.logo-square{
  width:56px; height:56px;
  border-radius:14px;
  background:#ff2d8c;
  display:flex; align-items:center; justify-content:center;
  font-weight:800;
  font-size:1.15rem;
  color:#1a0410;
  box-shadow:0 10px 32px rgba(255,45,140,0.35);
  animation:pulseScale 2.2s ease-in-out infinite;
}

.brand{
  display:flex; flex-direction:column; align-items:center;
  gap:.15rem;
  font-weight:700;
  letter-spacing:.06em;
  font-size:1.05rem;
  margin-bottom:2.1rem;
}
.word{ opacity:0; animation:rise .5s cubic-bezier(.2,.7,.2,1) both }
.w1{ animation-delay:.12s }
.w2{ animation-delay:.24s }
.pink{ color:#ff2d8c }

.bar-track{
  width:180px;
  height:3px;
  border-radius:999px;
  background:rgba(255,255,255,0.08);
  overflow:hidden;
  animation:rise .5s cubic-bezier(.2,.7,.2,1) .32s both;
}
.bar-fill{
  height:100%;
  border-radius:999px;
  background:linear-gradient(90deg, #ff2d8c, #ff8fc7);
  transition:width .12s linear;
}
.pct{
  margin-top:.65rem;
  font-size:.72rem;
  letter-spacing:.08em;
  color:rgba(255,255,255,0.4);
  font-variant-numeric:tabular-nums;
  animation:rise .5s cubic-bezier(.2,.7,.2,1) .38s both;
}

/* Smooth exit: parent should wrap <Loading> in a <Transition name="loading-fade">
   using the classes below, or reuse .ready for a self-driven fade. */
.loading-overlay.ready{
  animation:overlayOut .5s ease forwards;
}

@keyframes rise{
  from{ opacity:0; transform:translateY(10px) }
  to{ opacity:1; transform:none }
}
@keyframes pulseScale{
  0%,100%{ transform:scale(1) }
  50%{ transform:scale(1.06) }
}
@keyframes breathe{
  0%,100%{ opacity:.7; transform:scale(1) }
  50%{ opacity:1; transform:scale(1.08) }
}
@keyframes overlayOut{
  from{ opacity:1; filter:blur(0) }
  to{ opacity:0; filter:blur(6px); }
}

@media (prefers-reduced-motion: reduce){
  .glow, .logo-square, .mark, .word, .bar-track, .pct{ animation:none !important; opacity:1 !important; transform:none !important }
}
</style>