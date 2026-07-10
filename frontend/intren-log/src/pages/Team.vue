<script setup lang="ts">
import MemberCard from '../components/MemberCard.vue'
import members from '../data/members'
</script>

<template>
  <section>
    <h2 class="section-title">OUR <span>TEAM</span></h2>
    <p class="muted">สมาชิกฝึกงานทั้งหมด {{ members.length }} คน</p>

    <div class="grid">
      <MemberCard v-for="m in members" :key="m.id" :member="m" />
    </div>
  </section>
</template>

<style scoped>
.section-title{ font-size:2.8rem; font-weight:900 }
.section-title span{ color:#ff3fa6 }
.muted{ color:rgba(255,255,255,0.6); margin-bottom:1rem }
.grid{ display:grid; grid-template-columns:repeat(2,1fr); gap:1.25rem }
@media(max-width:800px){ .grid{ grid-template-columns:1fr } }
</style>
