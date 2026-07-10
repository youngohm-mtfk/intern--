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
      <router-link to="/">หน้าแรก</router-link>
      <router-link to="/team">สมาชิก</router-link>
    </nav>
  </header>
</template>

<style scoped>
.topbar{ display:flex; justify-content:space-between; align-items:center; padding:1rem 2rem; background:#0b0708; color:#fff }
.brand{ display:flex; gap:.75rem; align-items:center; cursor:pointer }
.logo-square{ width:36px; height:36px; border-radius:8px; background:var(--brand-pink); display:flex; align-items:center; justify-content:center; font-weight:700; box-shadow:0 6px 20px rgba(255,63,166,0.12) }
.brand-text span{ color:var(--brand-pink) }
nav a{ color:rgba(255,255,255,0.85); margin-left:1rem; text-decoration:none; padding:.5rem; border-radius:8px; transition:all .2s }
nav a:hover{ transform:translateY(-2px); background:rgba(255,63,166,0.04) }
</style>
