<script setup lang="ts">
const features = [
  { icon: 'clock', title: 'บันทึกเวลา', desc: 'ลงเวลาเข้า-ออกงานทุกวัน' },
  { icon: 'camera', title: 'บันทึกกิจกรรม', desc: 'ถ่ายรูปและบันทึกสิ่งที่ทำ' },
  { icon: 'users', title: 'โปรไฟล์สมาชิก', desc: 'หน้าส่วนตัวแต่ละคน' },
  { icon: 'sparkle', title: 'รายสัปดาห์', desc: 'แบ่งตาม Week 1, 2, 3…' },
]
</script>

<template>
  <section class="hero">
    <div class="embers" aria-hidden="true">
      <span class="ember" v-for="n in 7" :key="n"></span>
    </div>

    <small class="tag">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z"/></svg>
      ระบบบันทึกการฝึกงาน
    </small>

    <h1 class="title">INFORMATION<br /><span>TECHNOLOGY</span></h1>

    <p class="lead">บันทึกทุกวันของการฝึกงาน ลงเวลา ถ่ายรูป และบันทึกประสบการณ์</p>

    <div class="cta">
      <router-link to="/team" class="btn primary">
        เริ่มต้นใช้งาน
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
      </router-link>
      <router-link to="/team" class="btn ghost">บันทึกเวลา</router-link>
    </div>

    <div class="features">
      <div
        class="feature-card"
        v-for="(f, i) in features"
        :key="f.title"
        :style="{ '--i': i }"
      >
        <div class="icon">
          <svg v-if="f.icon==='clock'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
          <svg v-else-if="f.icon==='camera'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="14" r="3.5"/></svg>
          <svg v-else-if="f.icon==='users'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M2.8 19c.6-3.4 3-5.2 6.2-5.2s5.6 1.8 6.2 5.2"/><circle cx="17" cy="8.5" r="2.4"/><path d="M15.5 13.6c2.3.3 4 1.9 4.5 4.7"/></svg>
          <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z"/></svg>
        </div>
        <div class="feature-title">{{ f.title }}</div>
        <div class="feature-desc">{{ f.desc }}</div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero{
  min-height:80vh;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  text-align:center;
  padding:3rem 0 2rem;
  position:relative;
  overflow:hidden;
}

/* Ambient smoke/ember particles drifting up behind the hero content —
   decorative only (aria-hidden), ignores clicks. */
.embers{
  position:absolute;
  inset:0;
  pointer-events:none;
  z-index:0;
}
.ember{
  position:absolute;
  bottom:-40px;
  width:6px; height:6px;
  border-radius:50%;
  background:radial-gradient(circle, rgba(255,102,179,0.9), rgba(255,63,166,0) 70%);
  filter:blur(1px);
  opacity:0;
  animation:emberRise 7s ease-in infinite;
}
.ember:nth-child(1){ left:8%;  animation-delay:.2s;  width:5px; height:5px }
.ember:nth-child(2){ left:22%; animation-delay:1.6s; width:8px; height:8px }
.ember:nth-child(3){ left:38%; animation-delay:3.4s; width:4px; height:4px }
.ember:nth-child(4){ left:54%; animation-delay:.9s;  width:7px; height:7px }
.ember:nth-child(5){ left:68%; animation-delay:2.6s; width:5px; height:5px }
.ember:nth-child(6){ left:82%; animation-delay:4.2s; width:6px; height:6px }
.ember:nth-child(7){ left:93%; animation-delay:1.2s; width:4px; height:4px }

@keyframes emberRise{
  0%{ transform:translateY(0) translateX(0); opacity:0 }
  8%{ opacity:.8 }
  50%{ transform:translateY(-45vh) translateX(12px); opacity:.5 }
  92%{ opacity:0 }
  100%{ transform:translateY(-80vh) translateX(-8px); opacity:0 }
}

.hero > *:not(.embers){ position:relative; z-index:1 }

.tag{
  display:inline-flex;
  align-items:center;
  gap:.4rem;
  background:var(--surface);
  border:1px solid var(--border);
  padding:.45rem 1rem;
  border-radius:999px;
  color:var(--pink);
  font-size:.82rem;
  font-weight:500;
  margin-bottom:1.75rem;
  animation:rise .6s ease both;
}

.title{
  font-size:clamp(2.4rem, 6.4vw, 4.6rem);
  font-weight:800;
  line-height:1.08;
  color:var(--text);
  animation:rise .6s ease .06s both;
}
.title span{ color:var(--pink) }

.lead{
  color:var(--text-muted);
  margin:1.5rem 0 0;
  font-size:1.05rem;
  max-width:620px;
  animation:rise .6s ease .12s both;
}

.cta{
  display:flex;
  gap:1rem;
  justify-content:center;
  margin-top:2.25rem;
  animation:rise .6s ease .18s both;
}

.btn{
  display:inline-flex;
  align-items:center;
  gap:.5rem;
  padding:.85rem 1.5rem;
  border-radius:999px;
  text-decoration:none;
  font-weight:600;
  font-size:.95rem;
  transition:transform .18s ease, box-shadow .18s ease, background .18s ease, border-color .18s ease;
}
.btn.primary{
  background:var(--pink);
  color:#1a0410;
  box-shadow:0 10px 26px rgba(255,45,140,0.25);
}
.btn.primary:hover{ transform:translateY(-2px); box-shadow:0 14px 30px rgba(255,45,140,0.35) }
.btn.ghost{
  background:transparent;
  border:1px solid var(--border);
  color:var(--text);
}
.btn.ghost:hover{ border-color:var(--pink); color:var(--pink); transform:translateY(-2px) }

.features{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:1rem;
  margin-top:4rem;
  width:100%;
  max-width:1080px;
}
.feature-card{
  background:var(--surface);
  border:1px solid var(--border);
  border-radius:14px;
  padding:1.25rem;
  text-align:left;
  transition:border-color .18s ease, transform .18s ease, box-shadow .18s ease;
  opacity:0;
  animation:rise .55s cubic-bezier(.2,.7,.2,1) both;
  /* staggered reveal: each card fades/rises a beat after the last */
  animation-delay:calc(.3s + var(--i) * .09s);
}
.feature-card:hover{ box-shadow:0 12px 28px rgba(255,45,140,0.12) }
.feature-card:hover{ border-color:var(--pink); transform:translateY(-3px) }
.feature-card .icon{
  width:38px; height:38px;
  border-radius:10px;
  background:var(--pink-soft);
  color:var(--pink);
  display:flex; align-items:center; justify-content:center;
  margin-bottom:.9rem;
}
.feature-title{ font-weight:600; font-size:.95rem; margin-bottom:.3rem }
.feature-desc{ color:var(--text-dim); font-size:.82rem }

@keyframes rise{
  from{ opacity:0; transform:translateY(14px) }
  to{ opacity:1; transform:none }
}

@media(max-width:900px){
  .features{ grid-template-columns:repeat(2,1fr) }
}
@media(max-width:600px){
  .hero{ min-height:auto; padding:2.5rem 0 1.5rem }
  .cta{ flex-direction:column; align-items:stretch; width:100%; padding:0 1rem }
  .features{ grid-template-columns:1fr; padding:0 1rem }
}

@media (prefers-reduced-motion: reduce){
  .ember{ display:none }
  .btn.primary::after{ display:none }
  .tag, .title, .lead, .cta, .feature-card{ animation:none !important; opacity:1 !important }
}
</style>