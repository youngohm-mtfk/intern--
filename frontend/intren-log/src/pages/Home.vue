<script setup lang="ts">
</script>

<template>
  <section class="hero">
    <div class="hero-inner">
      <small class="tag">ระบบบันทึกการฝึกงาน</small>
      <h1>INFORMATION<br/><span>TECHNOLOGY</span></h1>
      <p class="lead">บันทึกทุกวันของการฝึกงาน ลงเวลา ถ่ายรูป และบันทึกประสบการณ์</p>

      <div class="cta">
        <router-link to="/members" class="btn primary">เริ่มต้นใช้งาน</router-link>
        <router-link to="/team" class="btn ghost">บันทึกเวลา</router-link>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero{ min-height:70vh; display:flex; align-items:center; justify-content:center; background: radial-gradient(ellipse at center, rgba(196,24,100,0.18) 0%, rgba(0,0,0,0.9) 60%); color:#fff }
.hero-inner{ text-align:center; max-width:860px }
.hero .tag{ display:inline-block; background:rgba(255,255,255,0.06); padding:.4rem .8rem; border-radius:999px; color:#ffbfdc; margin-bottom:1rem }
.hero h1{ font-size:5rem; margin:0; font-weight:900 }
.hero h1 span{ color:#ff3fa6 }
.lead{ color:rgba(255,255,255,0.7); margin:1rem 0 }
.cta{ display:flex; gap:1rem; justify-content:center; margin-top:1.5rem }
.btn{ padding:.8rem 1.2rem; border-radius:8px; text-decoration:none }
.btn.primary{ background:#ff3fa6; color:#fff }
.btn.ghost{ background:transparent; border:1px solid rgba(255,255,255,0.08); color:#fff }
@media(max-width:600px){ .hero h1{ font-size:3rem } }
</style>
