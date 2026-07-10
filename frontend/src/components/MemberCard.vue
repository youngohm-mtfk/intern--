<script setup lang="ts">
const props = defineProps<{ member: any }>()
</script>

<template>
  <router-link :to="`/member/${member.id}`" class="member-card">
    <div class="avatar">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c1-4.5 4-6.5 8-6.5s7 2 8 6.5"/></svg>
    </div>
    <div class="meta">
      <h4>{{ member.name }}</h4>
      <div class="tiny">{{ member.role }}</div>
      <p class="desc">{{ member.description }}</p>
    </div>
    <span class="goto" aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
    </span>
  </router-link>
</template>

<style scoped>
.member-card{
  display:flex;
  align-items:center;
  gap:1.1rem;
  padding:1.4rem;
  background:var(--surface);
  border:1px solid var(--border);
  border-radius:16px;
  text-decoration:none;
  color:var(--text);
  position:relative;
  transition:border-color .18s ease, transform .18s ease, background .18s ease;
  opacity:0;
  animation:card-rise .5s cubic-bezier(.2,.7,.2,1) both;
  animation-delay:calc(.08s + var(--i, 0) * .07s);
}
.member-card:hover{
  border-color:var(--pink);
  transform:translateY(-2px);
  background:var(--surface-2);
}
.avatar{
  width:56px; height:56px;
  border-radius:12px;
  background:var(--pink-soft);
  color:var(--pink);
  flex-shrink:0;
  display:flex; align-items:center; justify-content:center;
}
.meta{ min-width:0; flex:1 }
.meta h4{ margin:0; font-weight:600; font-size:1.02rem }
.tiny{ color:var(--pink); font-size:.82rem; font-weight:500; margin-top:.15rem }
.desc{
  color:var(--text-dim);
  margin:.5rem 0 0;
  font-size:.85rem;
  line-height:1.4;
  overflow:hidden;
  text-overflow:ellipsis;
  display:-webkit-box;
  -webkit-line-clamp:2;
  -webkit-box-orient:vertical;
}
.goto{
  color:var(--text-dim);
  flex-shrink:0;
  transition:color .18s ease, transform .18s ease;
}
.member-card:hover .goto{ color:var(--pink); transform:translateX(3px) }

@media(max-width:480px){
  .member-card{ padding:1.1rem }
  .avatar{ width:48px; height:48px }
}

@keyframes card-rise{
  from{ opacity:0; transform:translateY(12px) }
  to{ opacity:1; transform:none }
}

@media (prefers-reduced-motion: reduce){
  .member-card{ animation:none; opacity:1 }
}
</style>