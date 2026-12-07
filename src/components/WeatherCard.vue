<script setup>
import { ref, computed } from 'vue'
import Borderline from './Borderline.vue'
import WeatherForecastDay from './WeatherForecastDay.vue'
import WeatherInfo from './WeatherInfo.vue'
import sweaterImg from '@/assets/haninabz-woman-8439003.png'
import shortsImg from '@/assets/brandonascimento-woman-2233820.jpg'

const props = defineProps({
  place: Object,
  isSaved: Boolean,
})

const emit = defineEmits(['delete-place', 'save-place'])

const showDetail = ref(false)

const removePlace = (placeName) => {
  emit('delete-place', placeName)
  showDetail.value = false
}

// Rain codes from https://www.weatherapi.com/docs/conditions.json
const RAIN_CODES = [
  1063, 1150, 1153, 1168, 1171, 1180, 1183, 1186, 1189, 1192, 1195, 1198, 1201, 1240, 1243, 1246,
  1273, 1276, 1030,
]

const isRaining = computed(() => {
  return RAIN_CODES.includes(props.place?.current?.condition?.code)
})
const isSunny = computed(() => {
  return props.place?.current?.condition?.code === 1000 && props.place?.current?.is_day === 1
})
</script>

<template>
  <div
    :class="[
      place.current.is_day === 1 ? 'bg-day' : 'bg-night',
      isRaining ? 'bg-rain' : '',
      isSunny ? 'bg-sunny' : '',
    ]"
    class="text-white p-10 rounded-lg shadow-lg gap-6 mb-6 relative overflow-hidden"
  >
    <!-- Location & time -->
    <div class="mb-2 flex justify-between items-center">
      <div class="flex items-center justify-center gap-2">
        <i class="fa-solid fa-location-dot"></i>
        <h1 class="text-1xl">
          {{ place.location.name }}, {{ place.location.region }}, {{ place.location.country }}
        </h1>
      </div>
      <div class="flex items-center justify-center gap-2">
        <i class="fa-solid fa-clock"></i>
        <h1 class="text-3xl">
          {{
            new Date(place.location.localtime).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })
          }}
        </h1>
      </div>
    </div>

    <!-- current weather -->
    <div class="text-center flex-1">
      <img :src="place.current.condition.icon" alt="icon" width="150" class="mx-auto -mb-10" />
      <h1 class="text-8xl mb-2">{{ Math.round(place.current.temp_f) }}&deg;</h1>
      <p class="text-2xl">{{ place.current.condition.text }}</p>
    </div>
    <Borderline />

    <div>
      <img
        :src="place.current.temp_f < 65 ? sweaterImg : shortsImg"
        class="max-w-[128px] max-h-[128px] mx-auto"
      />
    </div>
    <div class="text-center">
      {{ place.current.temp_f < 65 ? 'Wear a sweater' : 'Wear some shorts' }}
    </div>
    <Borderline />
    <!-- add logic to determine what to wear based on temp here ? -->

    <div class="flex justify-center mb-2">
      <button @click="emit('save-place', place)">
        {{ isSaved ? 'Saved' : 'Save' }}
      </button>
    </div>

    <div class="flex justify-center mb-2">
      <router-link :to="`/hourly/${place.placeId}`">Hourly</router-link>
    </div>
    <div class="flex justify-center mb-2">
      <router-link :to="`/3-day-forecast/${place.placeId}`">3 Day Forecast</router-link>
    </div>

    <Borderline />

    <!-- forecast -->
    <div v-for="(day, idx) in place.forecast.forecastday" :key="idx">
      <WeatherForecastDay :day="day" />
    </div>

    <!-- info -->
    <Transition name="fade">
      <div v-show="showDetail">
        <WeatherInfo
          :place="place"
          @close-info="showDetail = false"
          @remove-place="removePlace(place.location.name)"
        />
      </div>
    </Transition>

    <!-- forecast btn -->
    <div class="flex justify-end items-center gap-1 mt-10">
      <button @click="showDetail = true">
        More <i class="fa-solid fa-arrow-right text-sm -mb-px"></i>
      </button>
    </div>
  </div>
</template>

<style scoped>
.bg-day {
  background-color: #8ec5fc;
  background-image: linear-gradient(62deg, #8ec5fc 0%, #e0c3fc 100%);
}

.bg-night {
  background-color: #07223d;
  background-image: linear-gradient(62deg, #0a2a4a 0%, #270845 100%);
}

.bg-rain {
  /* Dark tint + image so white text remains easy to read */
  /* Needs to be placed below bg-day and bg-night in order to override them */
  background-image:
    linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)),
    url('@/assets/avecalvar-windshield-5366584.jpg');
  background-size: cover;
  background-position: center;
}

.bg-sunny {
  /* Dark tint + image so white text remains easy to read */
  /* Needs to be placed below bg-day and bg-night in order to override them */
  background-image:
    linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)),
    url('@/assets/pixaline-sun-1987414_640.png');
  background-size: cover;
  background-position: center;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
