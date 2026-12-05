import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import HourlyView from '../views/HourlyView.vue'
import ThreeDayForecastView from '../views/ThreeDayForecastView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/hourly/:id', name: 'hourly', component: HourlyView, props: true },
    { path: '/3-day-forecast/:id', name: '3day', component: ThreeDayForecastView, props: true },
  ],
})

export default router
