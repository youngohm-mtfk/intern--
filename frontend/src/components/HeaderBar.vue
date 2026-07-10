<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <header class="topbar">
    <div class="brand" @click="router.push('/')">
      <div class="logo-square">IT</div>
      <div class="brand-text">INFORMATION <span>TECH</span></div>
    </div>

    <nav>
      <router-link to="/" class="nav-link" exact-active-class="active">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>
        หน้าแรก
      </router-link>
      <router-link to="/team" class="nav-link" active-class="active">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M2.8 19c.6-3.4 3-5.2 6.2-5.2s5.6 1.8 6.2 5.2"/><circle cx="17" cy="8.5" r="2.4"/><path d="M15.5 13.6c2.3.3 4 1.9 4.5 4.7"/></svg>
        สมาชิก
      </router-link>
    </nav>
  </header>
</template>

<style scoped>
.topbar{
  display:flex;
  justify-content:space-between;
  align-items:center;
  padding:1.1rem 2rem;
  background:var(--bg);
  position:sticky;
  top:0;
  z-index:50;
  border-bottom:1px solid transparent;
}
.brand{ display:flex; gap:.75rem; align-items:center; cursor:pointer }
.logo-square{
  width:36px; height:36px;
  border-radius:9px;
  background:var(--pink);
  display:flex; align-items:center; justify-content:center;
  font-weight:800;
  font-size:.85rem;
  color:#1a0410;
  box-shadow:0 6px 20px rgba(255,45,140,0.28);
}
.brand-text{ font-weight:700; letter-spacing:.02em; font-size:1.02rem }
.brand-text span{ color:var(--pink) }

nav{ display:flex; gap:.4rem }
.nav-link{
  display:flex; align-items:center; gap:.45rem;
  color:var(--text-muted);
  text-decoration:none;
  padding:.55rem 1.1rem;
  border-radius:999px;
  font-size:.92rem;
  font-weight:500;
  border:1px solid transparent;
  transition:color .18s ease, border-color .18s ease, background .18s ease, transform .12s ease;
}
.nav-link:hover{ color:var(--text); transform:translateY(-1px) }
.nav-link:active{ transform:translateY(0) scale(.97) }
.nav-link.active{
  color:var(--text);
  border-color:var(--pink);
  background:var(--pink-soft);
}

@media (max-width:640px){
  .topbar{ padding:.9rem 1.1rem }
  .brand-text{ font-size:.9rem }
  .nav-link span{ display:none }
}
</style>