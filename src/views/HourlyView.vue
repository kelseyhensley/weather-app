<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement } from 'chart.js'
import BarChart from '../components/BarChart.vue'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement)

const route = useRoute()
const tempChart = ref(null)
const rainChart = ref(null)

const getWeather = async (id) => {
  const res = await fetch(
    // only need 1 day
    `https://api.weatherapi.com/v1/forecast.json?key=4957a3775b764ed0b2b210422263011&q=id:${id}&days=1&aqi=no&alerts=no`,
  )
  const data = await res.json()
  const hours = data.forecast.forecastday[0].hour
  const labels = hours.map((h) => h.time.split(' ')[1])

  tempChart.value = {
    labels,
    datasets: [
      {
        label: `${data.location.name} Temp (°F)`,
        data: hours.map((h) => h.temp_f),
      },
    ],
  }

  rainChart.value = {
    labels,
    datasets: [
      {
        label: `${data.location.name} Rain (in)`,
        data: hours.map((h) => h.precip_in),
      },
    ],
  }
}

onMounted(() => {
  getWeather(route.params.id)
})
</script>

<template>
  <div>
    <router-link to="/">Back</router-link>

    <div v-if="tempChart && rainChart" class="max-w-md mx-auto">
      <BarChart :chart-data="tempChart" />

      <BarChart :chart-data="rainChart" />
    </div>
  </div>
</template>
