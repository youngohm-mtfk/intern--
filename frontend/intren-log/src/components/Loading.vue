<template>
  <div class="loading-overlay">
    <div class="loader">
      <div class="dot pink"></div>
      <div class="dot"></div>
      <div class="dot"></div>
    </div>
    <div class="brand">INFORMATION <span>TECH</span></div>
  </div>
</template>

<style scoped>
.loading-overlay{ position:fixed; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; background:linear-gradient(180deg, #0b0608 0%, #14060a 70%); z-index:9999; color:#fff }
.loader{ display:flex; gap:.6rem; margin-bottom:1rem }
.dot{ width:18px; height:18px; border-radius:50%; background:rgba(255,255,255,0.12); transform:scale(0.8); animation:pop 1s infinite ease-in-out }
.dot.pink{ background:linear-gradient(90deg,#ff66b3,#ff2d85) }
.dot:nth-child(2){ animation-delay:.15s }
.dot:nth-child(3){ animation-delay:.3s }
@keyframes pop{ 0%,100%{ transform:scale(.8); opacity:.6 }50%{ transform:scale(1.3); opacity:1 } }
.brand{ font-weight:800 }
.brand span{ color:#ff3fa6 }
</style>
