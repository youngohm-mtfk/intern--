<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import members from '../data/members'
import { ref } from 'vue'
import { getEntriesFor, addEntry, removeEntry } from '../store/entries'
import TimeEntryForm from '../components/TimeEntryForm.vue'

const route = useRoute()
const router = useRouter()
const id = route.params.id as string
const member = members.find(m => String(m.id) === String(id))

if (!member) {
  router.replace('/team')
}

const entries = ref(getEntriesFor(id || ''))
const showForm = ref(false)

function openForm(){ showForm.value = true }
function closeForm(){ showForm.value = false }

function handleAdd(entry:any){
  entry.id = Date.now().toString()
  addEntry(id, entry)
  entries.value = getEntriesFor(id)
  closeForm()
}

function handleRemove(entryId:string){
  if(!confirm('ลบรายการนี้?')) return
  removeEntry(id, entryId)
  entries.value = getEntriesFor(id)
}
</script>

<template>
  <section v-if="member" class="member-page">
    <button @click="$router.back()" class="back">← กลับหน้าสมาชิก</button>
    <div class="profile">
      <div class="avatar">👤</div>
      <div>
        <h3>{{ member.name }}</h3>
        <p class="role">{{ member.role }}</p>
        <p class="desc">{{ member.description }}</p>
      </div>
      <div class="actions">
        <button class="btn primary" @click="openForm">+ เพิ่มบันทึก</button>
      </div>
    </div>

    <section class="entries">
      <h4>เวลาเข้า-ออก</h4>
      <div class="list">
        <transition-group name="fade" tag="div">
          <div v-for="e in entries" :key="e.id" class="entry">
            <div class="entry-left">
              <div class="date">{{ new Date(e.date).toLocaleDateString() }} <small>week {{ e.week }}</small></div>
              <div class="times">⏱️ <span class="in">{{ e.checkIn || '-' }}</span> — <span class="out">{{ e.checkOut || '-' }}</span></div>
            </div>
            <div class="entry-right">
              <div class="title">{{ e.title }}</div>
              <div class="desc">{{ e.details }}</div>
              <div class="thumbs">
                <img v-for="(img, idx) in e.images||[]" :key="idx" :src="img" />
              </div>
              <div class="entry-actions"><button @click="handleRemove(e.id)">ลบ</button></div>
            </div>
          </div>
        </transition-group>
        <div v-if="entries.length===0" class="empty">ยังไม่มีบันทึก</div>
      </div>
    </section>

    <TimeEntryForm v-if="showForm" @close="closeForm" @save="handleAdd" />
  </section>
</template>

<style scoped>
.member-page{ color:#fff }
.back{ background:transparent; border:none; color:#fff; margin-bottom:1rem }
.profile{ display:flex; gap:1rem; align-items:center }
.avatar{ width:96px; height:96px; border-radius:12px; background:rgba(255,63,166,0.12); display:flex; align-items:center; justify-content:center; font-size:2.2rem }
.role{ color:#ffbfdc }
.desc{ color:rgba(255,255,255,0.7) }
.actions{ margin-left:auto }
.entries{ margin-top:1.5rem }
.list{ display:flex; flex-direction:column; gap:0.9rem }
.entry{ display:flex; gap:1rem; padding:1rem; background:linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01)); border-radius:12px }
.entry-left{ width:220px }
.entry-left .date{ font-weight:700 }
.entry-right .thumbs img{ width:84px; height:56px; object-fit:cover; border-radius:8px; margin-right:0.5rem }
.empty{ color:rgba(255,255,255,0.5) }
.fade-enter-active,.fade-leave-active{ transition:all .3s }
.fade-enter-from{ opacity:0; transform:translateY(8px) }
.fade-enter-to{ opacity:1; transform:none }
.fade-leave-to{ opacity:0; transform:translateY(8px) }
.btn.primary{ background:linear-gradient(90deg,#ff66b3,#ff2d85); color:#fff; border:none; padding:.6rem 1rem; border-radius:8px }
.entry-actions button{ background:transparent; border:1px solid rgba(255,255,255,0.06); color:#ff6da6; padding:.35rem .6rem; border-radius:6px }
</style>
