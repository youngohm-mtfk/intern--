<script setup lang="ts">
import MemberCard from '../components/MemberCard.vue'
import members from '../data/members'
</script>

<template>
  <section class="team-page">
    <header class="page-head">
      <h2 class="section-title">OUR <span>TEAM</span></h2>
      <p class="muted">สมาชิกฝึกงานทั้งหมด {{ members.length }} คน</p>
    </header>

    <div class="grid">
      <MemberCard
        v-for="(m, i) in members"
        :key="m.id"
        :member="m"
        :style="{ '--i': i }"
      />
    </div>
  </section>
</template>

<style scoped>
.team-page{ padding-top:2.5rem; animation:rise .5s ease both }

.page-head{ margin-bottom:2rem }
.section-title{
  font-size:clamp(2rem, 5vw, 2.6rem);
  font-weight:800;
  color:var(--text);
}
.section-title span{ color:var(--pink) }
.muted{ color:var(--text-muted); margin:.5rem 0 0; font-size:.92rem }

.grid{
  display:grid;
  grid-template-columns:repeat(2,1fr);
  gap:1.25rem;
}

@keyframes rise{
  from{ opacity:0; transform:translateY(12px) }
  to{ opacity:1; transform:none }
}

@media(max-width:800px){
  .grid{ grid-template-columns:1fr }
}
</style>