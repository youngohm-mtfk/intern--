<script setup lang="ts">
import { ref } from 'vue'
import type { ActivityEntry } from '../store/entries'
const emit = defineEmits(['close', 'save'])

const week = ref(1)
const date = ref('')
const title = ref('')
const details = ref('')
const images = ref<string[]>([])

function onFile(e: Event) {
  const input = e.target as HTMLInputElement
  const f = input.files && input.files[0]
  if (!f) return
  const reader = new FileReader()
  reader.onload = () => { if (reader.result) images.value.push(String(reader.result)) }
  reader.readAsDataURL(f)
}

function save() {
  const entry: Partial<ActivityEntry> = {
    week: Number(week.value),
    date: date.value,
    title: title.value,
    details: details.value,
    images: images.value
  }
  emit('save', entry)
}
</script>

<template>
  <div class="modal-backdrop" @click.self="emit('close')">
    <div class="modal">
      <header>
        <h3>บันทึกกิจกรรมประจำสัปดาห์</h3>
        <button class="close" @click="emit('close')" aria-label="ปิด">✕</button>
      </header>

      <div class="form">
        <div class="row">
          <label>
            <span>สัปดาห์ที่</span>
            <input type="number" v-model="week" min="1" max="52" />
          </label>
          <label>
            <span>วันที่</span>
            <input type="date" v-model="date" />
          </label>
        </div>

        <label>
          <span>หัวข้อ</span>
          <input v-model="title" placeholder="สิ่งที่ทำวันนี้" />
        </label>

        <label>
          <span>รายละเอียด</span>
          <textarea v-model="details" rows="3" placeholder="อธิบายรายละเอียดของงานที่ทำ..."></textarea>
        </label>

        <label>
          <span>รูปภาพ</span>
          <label class="file-drop">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>
            เลือกรูปภาพ
            <input type="file" @change="onFile" accept="image/*" hidden />
          </label>
        </label>
        <div class="thumbs" v-if="images.length"><img v-for="(s,i) in images" :key="i" :src="s" /></div>
      </div>

      <footer>
        <button class="btn primary" @click="save">บันทึก</button>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.modal-backdrop{
  position:fixed; inset:0;
  display:grid;
  place-items:center;
  background:rgba(4,2,3,0.7);
  backdrop-filter:blur(2px);
  z-index:1000;
  padding:1.5rem;
  isolation:isolate;
}
.modal{
  width:520px;
  max-width:100%;
  max-height:90vh;
  overflow-y:auto;
  background:var(--surface, #170f11);
  border:1px solid var(--pink, #ff2d8c);
  box-shadow:0 0 0 1px rgba(255,45,140,0.15), 0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(255,45,140,0.12);
  border-radius:18px;
  padding:1.5rem;
  color:var(--text, #f5f1f2);
  font-family:'Kanit', sans-serif;
}
.modal header{ display:flex; justify-content:space-between; align-items:center; margin-bottom:1.1rem }
.modal h3{ font-size:1.1rem; font-weight:700; margin:0 }
.close{
  background:transparent; border:none; color:var(--text-muted,#9a9096);
  font-size:1.1rem; cursor:pointer; line-height:1;
  width:30px; height:30px; border-radius:8px;
  display:flex; align-items:center; justify-content:center;
  transition:background .15s ease, color .15s ease;
}
.close:hover{ background:rgba(255,255,255,0.06); color:#fff }

.form{ display:flex; flex-direction:column; gap:.9rem }
.row{ display:flex; gap:.75rem }
.row label{ flex:1 }

label{ display:flex; flex-direction:column; gap:.35rem; font-size:.85rem; color:var(--text-muted,#9a9096) }
input, textarea{
  padding:.65rem .8rem;
  border-radius:9px;
  border:1px solid var(--border, rgba(255,255,255,0.08));
  background:rgba(255,255,255,0.02);
  color:var(--text,#f5f1f2);
  font-family:inherit;
  font-size:.92rem;
  resize:vertical;
  transition:border-color .15s ease;
}
input::placeholder, textarea::placeholder{ color:var(--text-dim,#6f666b) }
input:focus, textarea:focus{ outline:none; border-color:var(--pink,#ff2d8c) }
input[type="date"]{ color-scheme:dark }

.file-drop{
  display:flex; align-items:center; gap:.5rem;
  border:1px dashed var(--border, rgba(255,255,255,0.15));
  border-radius:9px;
  padding:.75rem 1rem;
  cursor:pointer;
  color:var(--text-muted,#9a9096);
  font-size:.88rem;
  transition:border-color .15s ease, color .15s ease;
}
.file-drop:hover{ border-color:var(--pink,#ff2d8c); color:var(--text,#f5f1f2) }

.thumbs{ display:flex; flex-wrap:wrap; gap:.5rem }
.thumbs img{ width:64px; height:48px; object-fit:cover; border-radius:6px; border:1px solid var(--border, rgba(255,255,255,0.08)) }

footer{ margin-top:1.2rem }
.btn.primary{
  width:100%;
  background:var(--pink, #ff2d8c);
  color:#1a0410;
  border:none;
  padding:.8rem;
  border-radius:12px;
  font-weight:600;
  font-size:.95rem;
  cursor:pointer;
  transition:transform .15s ease, box-shadow .15s ease;
}
.btn.primary:hover{ transform:translateY(-1px); box-shadow:0 10px 24px rgba(255,45,140,0.3) }

@media (prefers-reduced-motion: reduce){
  .modal-enter-active, .modal-leave-active,
  .modal-enter-active .modal, .modal-leave-active .modal{ transition:none !important }
}

.modal-enter-active{ transition:opacity .22s ease }
.modal-leave-active{ transition:opacity .16s ease }
.modal-enter-from,
.modal-leave-to{ opacity:0 }

.modal-enter-active .modal{
  transition:opacity .22s ease, transform .22s cubic-bezier(.2,.7,.2,1);
}
.modal-leave-active .modal{
  transition:opacity .16s ease, transform .16s ease;
}
.modal-enter-from .modal{ opacity:0; transform:translateY(10px) scale(.97) }
.modal-leave-to .modal{ opacity:0; transform:translateY(6px) scale(.98) }
</style>