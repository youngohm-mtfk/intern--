<script setup lang="ts">
const props = defineProps<{ member: any }>()
</script>

<template>
  <article class="member-card">
    <div class="avatar">👤</div>
    <div class="meta">
      <h4>{{ member.name }}</h4>
      <div class="tiny">{{ member.role }}</div>
      <p class="desc">{{ member.description }}</p>
    </div>
    <router-link :to="`/member/${member.id}`" class="goto">→</router-link>
  </article>
</template>

<style scoped>
.member-card{ display:flex; align-items:center; gap:1rem; padding:1.1rem; background:rgba(255,255,255,0.02); border-radius:12px; position:relative }
.avatar{ width:56px; height:56px; border-radius:10px; background:rgba(255,63,166,0.12); display:flex; align-items:center; justify-content:center }
.meta h4{ margin:0; font-weight:700 }
.tiny{ color:#ffbfdc; font-size:0.85rem }
.desc{ color:rgba(255,255,255,0.6); margin:0.5rem 0 0 }
.goto{ position:absolute; right:1rem; color:rgba(255,255,255,0.6) }
</style>
