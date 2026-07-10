import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Team from '../pages/Team.vue'
import MemberDetail from '../pages/MemberDetail.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/team', name: 'Team', component: Team },
  { path: '/member/:id', name: 'MemberDetail', component: MemberDetail, props: true }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
