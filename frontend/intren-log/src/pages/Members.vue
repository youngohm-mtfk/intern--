<script setup lang="ts">
// Simple members/login UI scaffolded from target site
</script>

<template>
  <div class="members-page">
    <div class="card">
      <header class="card-header">
        <img src="../assets/logo.svg" alt="INTERNLOG" class="logo" />
        <h1>INTERNLOG</h1>
      </header>

      <form class="login-form" @submit.prevent>
        <label>
          <span>อีเมล</span>
          <input type="email" placeholder="you@example.com" />
        </label>

        <label>
          <span>รหัสผ่าน</span>
          <input type="password" placeholder="••••••••" />
        </label>

        <button class="btn primary" type="submit">เข้าสู่ระบบ</button>

        <div class="or">หรือเข้าสู่ระบบด้วย</div>

        <button class="btn google" type="button">เข้าสู่ระบบด้วย Google</button>

        <div class="links">
          <a href="/register">สมัครสมาชิก</a>
          <a href="/forgot-password">ลืมรหัสผ่าน?</a>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.members-page{
  min-height:100vh;
  display:flex;
  align-items:center;
  justify-content:center;
  padding:2rem;
  background: #f7f9fc;
}
.card{
  width:100%;
  max-width:420px;
  background:#fff;
  border-radius:10px;
  box-shadow:0 6px 24px rgba(10,15,30,0.08);
  padding:2rem;
}
.card-header{ text-align:center; margin-bottom:1rem }
.logo{ width:84px; height:84px; display:block; margin:0 auto 0.5rem }
.login-form label{ display:block; margin-bottom:0.75rem }
.login-form span{ display:block; font-size:0.9rem; margin-bottom:0.25rem }
.login-form input{ width:100%; padding:0.6rem 0.75rem; border:1px solid #dbe7f0; border-radius:6px }
.btn{ width:100%; padding:0.7rem; border-radius:6px; margin-top:0.75rem; cursor:pointer }
.btn.primary{ background:#2563eb; color:#fff; border:none }
.btn.google{ background:#fff; color:#111; border:1px solid #d1d5db }
.or{ text-align:center; margin-top:0.5rem; color:#6b7280 }
.links{ display:flex; justify-content:space-between; margin-top:1rem }
.links a{ color:#2563eb; text-decoration:none }

@media (max-width:420px){ .card{ padding:1rem } }
</style>
