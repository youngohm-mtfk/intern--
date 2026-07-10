<script setup lang="ts">
import { ref } from 'vue'
import type { TimeEntry } from '../store/entries'
const emit = defineEmits(['close','save'])

const date = ref(new Date().toISOString().slice(0,10))
const week = ref(1)
const checkIn = ref('')
const checkOut = ref('')
const title = ref('')
const details = ref('')
const images = ref<string[]>([])

function onFile(e:Event){
  const input = e.target as HTMLInputElement
  const f = input.files && input.files[0]
  if(!f) return
  const reader = new FileReader()
  reader.onload = ()=>{ if(reader.result) images.value.push(String(reader.result)) }
  reader.readAsDataURL(f)
}

function save(){
  const entry: Partial<TimeEntry> = {
    date: date.value,
    week: Number(week.value),
    checkIn: checkIn.value,
    checkOut: checkOut.value,
    title: title.value,
    details: details.value,
    images: images.value
  }
  emit('save', entry)
}
</script>

<template>
  <div class="modal-backdrop">
    <div class="modal">
      <header>
        <h3>บันทึกกิจกรรม</h3>
        <button class="close" @click="emit('close')">✕</button>
      </header>

      <div class="form">
        <label>สัปดาห์ <input type="number" v-model="week" min="1" max="52" /></label>
        <label>วันที่ <input type="date" v-model="date" /></label>
        <label>หัวข้อ <input v-model="title" /></label>
        <label>รายละเอียด <textarea v-model="details"></textarea></label>
        <label>เช็คอิน <input v-model="checkIn" placeholder="HH:MM" /></label>
        <label>เช็คเอาท์ <input v-model="checkOut" placeholder="HH:MM" /></label>
        <label>รูปภาพ <input type="file" @change="onFile" accept="image/*" /></label>
        <div class="thumbs"><img v-for="(s,i) in images" :key="i" :src="s" /></div>
      </div>

      <footer>
        <button class="btn ghost" @click="emit('close')">ยกเลิก</button>
        <button class="btn primary" @click="save">บันทึก</button>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.modal-backdrop{ position:fixed; inset:0; display:flex; align-items:center; justify-content:center; background:rgba(2,2,2,0.6); z-index:1000 }
.modal{ width:640px; max-width:94%; background:#0d0b0c; padding:1rem; border-radius:12px; color:#fff; box-shadow:0 10px 40px rgba(0,0,0,0.6) }
.modal header{ display:flex; justify-content:space-between; align-items:center }
.modal .form{ margin-top:0.8rem; display:flex; flex-direction:column; gap:.6rem }
.modal label{ display:flex; flex-direction:column; font-size:0.95rem }
.modal input,.modal textarea{ padding:.6rem; border-radius:8px; border:1px solid rgba(255,255,255,0.04); background:transparent; color:#fff }
.modal .thumbs img{ width:80px; height:56px; object-fit:cover; border-radius:8px; margin-right:6px }
.modal footer{ display:flex; justify-content:flex-end; gap:.6rem; margin-top:.8rem }
.btn.primary{ background:linear-gradient(90deg,#ff66b3,#ff2d85); color:#fff; border:none; padding:.6rem 1rem; border-radius:8px }
.btn.ghost{ background:transparent; border:1px solid rgba(255,255,255,0.06); color:#fff; padding:.5rem .9rem; border-radius:8px }
.close{ background:transparent; border:none; color:#fff; font-size:1.2rem }
</style>
