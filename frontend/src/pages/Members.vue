<script setup lang="ts">
// Simple members/login UI scaffolded from target site
</script>

<template>
  <div class="members-page">
    <div class="card">
      <header class="card-header">
        <div class="logo-square">IT</div>
        <h1>INFORMATION <span>TECH</span></h1>
        <p class="sub">เข้าสู่ระบบเพื่อบันทึกการฝึกงาน</p>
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

        <div class="or"><span>หรือเข้าสู่ระบบด้วย</span></div>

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
  min-height:calc(100vh - 4rem);
  display:flex;
  align-items:center;
  justify-content:center;
  padding:2rem 0;
}
.card{
  width:100%;
  max-width:420px;
  background:var(--surface);
  border:1px solid var(--border);
  border-radius:var(--radius);
  box-shadow:0 20px 50px rgba(0,0,0,0.4);
  padding:2.25rem;
  animation:rise .5s ease both;
}
.card-header{ text-align:center; margin-bottom:1.5rem }
.logo-square{
  width:52px; height:52px;
  margin:0 auto .9rem;
  border-radius:12px;
  background:var(--pink);
  color:#1a0410;
  display:flex; align-items:center; justify-content:center;
  font-weight:800;
  box-shadow:0 8px 22px rgba(255,45,140,0.28);
}
.card-header h1{
  font-size:1.15rem;
  font-weight:700;
  color:var(--text);
}
.card-header h1 span{ color:var(--pink) }
.card-header .sub{
  color:var(--text-muted);
  font-size:.85rem;
  margin:.5rem 0 0;
}

.login-form label{ display:block; margin-bottom:.9rem }
.login-form span{
  display:block;
  font-size:.82rem;
  margin-bottom:.35rem;
  color:var(--text-muted);
}
.login-form input{
  width:100%;
  padding:.7rem .85rem;
  background:rgba(255,255,255,0.02);
  border:1px solid var(--border);
  border-radius:9px;
  color:var(--text);
  font-family:inherit;
  transition:border-color .15s ease;
}
.login-form input::placeholder{ color:var(--text-dim) }
.login-form input:focus{ border-color:var(--pink); outline:none }

.btn{
  width:100%;
  padding:.75rem;
  border-radius:999px;
  margin-top:.6rem;
  cursor:pointer;
  font-weight:600;
  font-size:.92rem;
  border:none;
  transition:transform .15s ease, box-shadow .15s ease;
}
.btn.primary{
  background:var(--pink);
  color:#1a0410;
  box-shadow:0 8px 20px rgba(255,45,140,0.25);
}
.btn.primary:hover{ transform:translateY(-1px) }
.btn.google{
  background:transparent;
  color:var(--text);
  border:1px solid var(--border);
}
.btn.google:hover{ border-color:var(--pink); color:var(--pink) }

.or{
  text-align:center;
  margin:1rem 0 .4rem;
  color:var(--text-dim);
  font-size:.8rem;
  position:relative;
}
.or::before,.or::after{
  content:'';
  position:absolute;
  top:50%;
  width:32%;
  border-top:1px solid var(--border);
}
.or::before{ left:0 }
.or::after{ right:0 }

.links{
  display:flex;
  justify-content:space-between;
  margin-top:1.25rem;
  font-size:.85rem;
}
.links a{ color:var(--pink); text-decoration:none }
.links a:hover{ text-decoration:underline }

@keyframes rise{
  from{ opacity:0; transform:translateY(12px) }
  to{ opacity:1; transform:none }
}

@media (max-width:420px){ .card{ padding:1.5rem } }
</style>