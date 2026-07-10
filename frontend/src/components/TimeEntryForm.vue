<script setup lang="ts">
import { ref } from 'vue'
import type { TimeEntry } from '../store/entries'
const emit = defineEmits(['close', 'save'])

const date = ref('')
const checkIn = ref('')
const checkOut = ref('')
const note = ref('')

function save() {
  const entry: Partial<TimeEntry> = {
    date: date.value,
    checkIn: checkIn.value,
    checkOut: checkOut.value,
    note: note.value
  }
  emit('save', entry)
}
</script>

<template>
  <div class="modal-backdrop" @click.self="emit('close')">
    <div class="modal">
      <header>
        <h3>บันทึกเวลาเข้า-ออก</h3>
        <button class="close" @click="emit('close')" aria-label="ปิด">✕</button>
      </header>

      <div class="form">
        <label>
          <span>วันที่</span>
          <input type="date" v-model="date" />
        </label>

        <div class="row">
          <label>
            <span>เวลาเข้า</span>
            <input type="time" v-model="checkIn" />
          </label>
          <label>
            <span>เวลาออก</span>
            <input type="time" v-model="checkOut" />
          </label>
        </div>

        <label>
          <span>หมายเหตุ (ไม่บังคับ)</span>
          <input v-model="note" placeholder="เช่น มาสาย, ลาป่วย" />
        </label>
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
  width:460px;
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
input{
  padding:.65rem .8rem;
  border-radius:9px;
  border:1px solid var(--border, rgba(255,255,255,0.08));
  background:rgba(255,255,255,0.02);
  color:var(--text,#f5f1f2);
  font-family:inherit;
  font-size:.92rem;
  transition:border-color .15s ease;
}
input::placeholder{ color:var(--text-dim,#6f666b) }
input:focus{ outline:none; border-color:var(--pink,#ff2d8c) }
input[type="date"], input[type="time"]{ color-scheme:dark }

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