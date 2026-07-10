<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import members from '../data/members'
import { ref } from 'vue'
import {
  getTimeEntriesFor, addTimeEntry, removeTimeEntry,
  getActivityEntriesFor, addActivityEntry, removeActivityEntry
} from '../store/entries'
import TimeEntryForm from '../components/TimeEntryForm.vue'
import ActivityEntryForm from '../components/ActivityEntryForm.vue'

const route = useRoute()
const router = useRouter()
const id = route.params.id as string
const member = members.find(m => String(m.id) === String(id))

if (!member) {
  router.replace('/team')
}

const timeEntries = ref(getTimeEntriesFor(id || ''))
const activityEntries = ref(getActivityEntriesFor(id || ''))
const showTimeForm = ref(false)
const showActivityForm = ref(false)
const activeTab = ref<'time' | 'activity'>('time')

function openForm() {
  if (activeTab.value === 'time') showTimeForm.value = true
  else showActivityForm.value = true
}
function closeTimeForm() { showTimeForm.value = false }
function closeActivityForm() { showActivityForm.value = false }

function handleAddTime(entry: any) {
  entry.id = Date.now().toString()
  addTimeEntry(id, entry)
  timeEntries.value = getTimeEntriesFor(id)
  closeTimeForm()
}
function handleAddActivity(entry: any) {
  entry.id = Date.now().toString()
  addActivityEntry(id, entry)
  activityEntries.value = getActivityEntriesFor(id)
  closeActivityForm()
}

function handleRemoveTime(entryId: string) {
  if (!confirm('ลบรายการนี้?')) return
  removeTimeEntry(id, entryId)
  timeEntries.value = getTimeEntriesFor(id)
}
function handleRemoveActivity(entryId: string) {
  if (!confirm('ลบรายการนี้?')) return
  removeActivityEntry(id, entryId)
  activityEntries.value = getActivityEntriesFor(id)
}
</script>

<template>
  <section v-if="member" class="member-page">
    <button @click="$router.back()" class="back">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>
      กลับหน้าสมาชิก
    </button>

    <div class="profile">
      <div class="avatar">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c1-4.5 4-6.5 8-6.5s7 2 8 6.5"/></svg>
      </div>
      <div class="profile-info">
        <h3>{{ member.name }}</h3>
        <p class="role">{{ member.role }}</p>
        <p class="desc">{{ member.description }}</p>
      </div>
    </div>

    <div class="tabs">
      <button class="tab" :class="{ active: activeTab === 'time' }" @click="activeTab = 'time'">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
        บันทึกเวลา
      </button>
      <button class="tab" :class="{ active: activeTab === 'activity' }" @click="activeTab = 'activity'">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v18H6.5A2.5 2.5 0 0 1 4 18.5z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v18h5.5a2.5 2.5 0 0 0 2.5-2.5z"/></svg>
        กิจกรรมรายสัปดาห์
      </button>
    </div>

    <!-- Time entries tab -->
    <section class="entries" v-if="activeTab === 'time'">
      <header class="entries-head">
        <h4>เวลาเข้า-ออกงาน</h4>
        <button class="btn primary" @click="openForm">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>
          เพิ่มเวลา
        </button>
      </header>

      <div class="list">
        <transition-group name="fade" tag="div">
          <div v-for="e in timeEntries" :key="e.id" class="entry">
            <div class="entry-left">
              <div class="date">{{ new Date(e.date).toLocaleDateString() }}</div>
              <div class="times">
                <span class="in">{{ e.checkIn || '-' }}</span>
                <span class="arrow">→</span>
                <span class="out">{{ e.checkOut || '-' }}</span>
              </div>
            </div>

            <div class="entry-right">
              <div class="desc">{{ e.note || 'ไม่มีหมายเหตุ' }}</div>
              <div class="entry-actions">
                <button @click="handleRemoveTime(e.id)">ลบ</button>
              </div>
            </div>
          </div>
        </transition-group>

        <div v-if="timeEntries.length === 0" class="empty">ยังไม่มีบันทึกเวลา</div>
      </div>
    </section>

    <!-- Weekly activity tab -->
    <section class="entries" v-else>
      <header class="entries-head">
        <h4>กิจกรรมประจำสัปดาห์</h4>
        <button class="btn primary" @click="openForm">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>
          เพิ่มบันทึก
        </button>
      </header>

      <div class="list">
        <transition-group name="fade" tag="div">
          <div v-for="e in activityEntries" :key="e.id" class="entry">
            <div class="entry-left">
              <div class="date">{{ e.date ? new Date(e.date).toLocaleDateString() : '-' }}</div>
              <small class="week">week {{ e.week }}</small>
            </div>
            <div class="entry-right">
              <div class="title">{{ e.title }}</div>
              <div class="desc">{{ e.details }}</div>
              <div class="thumbs" v-if="(e.images || []).length">
                <img v-for="(img, idx) in e.images || []" :key="idx" :src="img" />
              </div>
              <div class="entry-actions">
                <button @click="handleRemoveActivity(e.id)">ลบ</button>
              </div>
            </div>
          </div>
        </transition-group>

        <div v-if="activityEntries.length === 0" class="empty">ยังไม่มีบันทึกกิจกรรม เริ่มเพิ่มได้เลย!</div>
      </div>
    </section>

    <Transition name="modal">
      <TimeEntryForm v-if="showTimeForm" @close="closeTimeForm" @save="handleAddTime" />
    </Transition>
    <Transition name="modal">
      <ActivityEntryForm v-if="showActivityForm" @close="closeActivityForm" @save="handleAddActivity" />
    </Transition>
  </section>
</template>

<style scoped>
.member-page{ color:var(--text); padding-top:2.5rem; animation:rise .5s ease both }

.back{
  display:inline-flex;
  align-items:center;
  gap:.4rem;
  background:transparent;
  border:none;
  color:var(--text-muted);
  margin-bottom:1.5rem;
  cursor:pointer;
  font-size:.9rem;
  padding:0;
  transition:color .15s ease;
}
.back:hover{ color:var(--pink) }

.profile{ display:flex; gap:1.25rem; align-items:center; margin-bottom:1.75rem }
.avatar{
  width:72px; height:72px;
  border-radius:14px;
  background:var(--pink-soft);
  color:var(--pink);
  display:flex; align-items:center; justify-content:center;
  flex-shrink:0;
}
.profile-info h3{ font-size:1.4rem; font-weight:700; color:var(--text) }
.role{ color:var(--pink); font-size:.85rem; font-weight:500; margin:.3rem 0 0 }
.desc{ color:var(--text-dim); font-size:.85rem; margin:.25rem 0 0 }

.tabs{ display:flex; gap:.6rem; margin-bottom:2rem }
.tab{
  display:inline-flex; align-items:center; gap:.45rem;
  background:transparent;
  border:1px solid var(--border);
  color:var(--text-muted);
  padding:.55rem 1.1rem;
  border-radius:999px;
  font-size:.86rem;
  font-weight:500;
  cursor:pointer;
  transition:all .18s ease;
}
.tab:hover{ color:var(--text) }
.tab.active{ border-color:var(--pink); color:var(--text); background:var(--pink-soft) }

.entries-head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  margin-bottom:1.1rem;
}
.entries-head h4{ font-size:1.05rem; color:var(--text) }

.btn.primary{
  display:inline-flex; align-items:center; gap:.4rem;
  background:var(--pink);
  color:#1a0410;
  border:none;
  padding:.6rem 1.1rem;
  border-radius:999px;
  font-weight:600;
  font-size:.86rem;
  cursor:pointer;
  transition:transform .15s ease, box-shadow .15s ease;
}
.btn.primary:hover{ transform:translateY(-1px); box-shadow:0 8px 20px rgba(255,45,140,0.25) }

.list{ display:flex; flex-direction:column; gap:.9rem }

.entry{
  display:flex;
  background:var(--surface);
  border:1px solid var(--border);
  border-radius:14px;
  overflow:hidden;
  transition:border-color .15s ease, transform .15s ease;
}
.entry:hover{ border-color:var(--border); transform:translateY(-1px) }

.entry-left{
  width:170px;
  flex-shrink:0;
  padding:1.1rem 1rem;
  border-right:1px solid var(--border);
  display:flex;
  flex-direction:column;
  gap:.35rem;
  justify-content:center;
}
.entry-left .date{ font-weight:600; font-size:.92rem }
.entry-left .week{ color:var(--text-dim); font-size:.72rem }
.times{
  margin-top:.4rem;
  font-size:.82rem;
  display:flex;
  align-items:center;
  gap:.4rem;
}
.times .in{ color:var(--pink) }
.times .out{ color:var(--text) }
.times .arrow{ color:var(--text-dim) }

.entry-right{ padding:1.1rem 1.25rem; flex:1; min-width:0 }
.entry-right.full{ padding:1.25rem 1.4rem }
.entry-right .title{ font-weight:600; margin-bottom:.3rem }
.entry-right .desc{ color:var(--text-muted); font-size:.88rem; line-height:1.5 }
.entry-right .thumbs{ display:flex; flex-wrap:wrap; gap:.5rem; margin-top:.75rem }
.entry-right .thumbs img{
  width:84px; height:56px;
  object-fit:cover;
  border-radius:8px;
  border:1px solid var(--border);
}

.entry-actions{ margin-top:.75rem }
.entry-actions button{
  background:transparent;
  border:1px solid var(--border);
  color:var(--danger);
  padding:.35rem .75rem;
  border-radius:999px;
  cursor:pointer;
  font-size:.8rem;
  transition:border-color .15s ease, background .15s ease;
}
.entry-actions button:hover{ border-color:var(--danger); background:rgba(255,84,112,0.08) }

.empty{
  color:var(--text-dim);
  text-align:center;
  padding:3rem 1rem;
  border:1px dashed var(--border);
  border-radius:14px;
  font-size:.9rem;
}

.fade-enter-active,.fade-leave-active{ transition:all .3s }
.fade-enter-from{ opacity:0; transform:translateY(8px) }
.fade-enter-to{ opacity:1; transform:none }
.fade-leave-to{ opacity:0; transform:translateY(8px) }

@keyframes rise{
  from{ opacity:0; transform:translateY(12px) }
  to{ opacity:1; transform:none }
}

@media(max-width:640px){
  .entry{ flex-direction:column }
  .entry-left{ width:100%; flex-direction:row; flex-wrap:wrap; align-items:center; gap:.75rem; border-right:none; border-bottom:1px solid var(--border) }
  .tabs .tab span{ display:none }
}
</style>