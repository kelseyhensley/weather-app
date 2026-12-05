<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const place = ref(null)

const getWeather = async (id) => {
  const res = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=4957a3775b764ed0b2b210422263011&q=id:${id}&days=3&aqi=no&alerts=no`,
  )
  place.value = await res.json()
}

onMounted(() => {
  getWeather(route.params.id)
})
</script>

<template>
  <div class="p-6 max-w-2xl mx-auto">
    <router-link to="/">Back</router-link>

    <div v-if="place" class="mt-4">
      <h1 class="text-2xl font-bold mb-4">{{ place.location.name }} 3 Day Forecast</h1>

      <table class="w-full text-left">
        <thead>
          <tr>
            <th>Date</th>
            <th>Condition</th>
            <th>High</th>
            <th>Low</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="day in place.forecast.forecastday" :key="day.date">
            <td>{{ day.date }}</td>
            <td>{{ day.day.condition.text }}</td>
            <td>{{ Math.round(day.day.maxtemp_f) }}&deg;</td>
            <td>{{ Math.round(day.day.mintemp_f) }}&deg;</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
