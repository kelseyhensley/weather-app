<script setup>
import { ref } from 'vue'
import SearchInput from '../components/SearchInput.vue'
import WeatherCard from '../components/WeatherCard.vue'

const places = ref([])
const savedPlaces = ref(JSON.parse(localStorage.getItem('saved-locations') || '[]'))

const addPlace = (data) => {
  places.value.push(data)
}

const deletePlace = (name) => {
  if (confirm('Are you sure?')) {
    places.value = places.value.filter((p) => p.location.name !== name)
  }
}

const savePlace = (place) => {
  const placeExists = savedPlaces.value.some((p) => p.id === place.placeId)
  if (placeExists) {
    savedPlaces.value = savedPlaces.value.filter((p) => p.id !== place.placeId)
  } else {
    savedPlaces.value.push({
      id: place.placeId,
      name: place.location.name,
      region: place.location.region,
    })
    localStorage.setItem('saved-locations', JSON.stringify(savedPlaces.value))
  }
}

const viewSavedPlace = async (savedPlace) => {
  const res = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=4957a3775b764ed0b2b210422263011&q=id:${savedPlace.id}&days=3&aqi=no&alerts=no`,
  )
  const data = await res.json()
  addPlace({ ...data, placeId: savedPlace.id })
}

const removeSavedPlace = (id) => {
  savedPlaces.value = savedPlaces.value.filter((p) => p.id !== id)
  localStorage.setItem('saved-locations', JSON.stringify(savedPlaces.value))
}
</script>

<template>
  <main>
    <!-- Date -->
    <div class="text-center mb-6">
      Today is
      {{
        new Date().toLocaleDateString('en-us', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      }}
    </div>

    <!-- Search -->
    <div>
      <SearchInput @place-data="addPlace" />
    </div>

    <!-- Saved Locations -->
    <div v-if="savedPlaces.length" class="flex flex-wrap items-center gap-2 my-4">
      <span class="text-sm text-gray-500 font-medium">Saved Places:</span>
      <div
        v-for="place in savedPlaces"
        :key="place.id"
        class="flex itemss-center gap-2 bg-indigo-600 text-white px-3 py-1 rounded-full text-sm shadow"
      >
        <button type="button" @click="viewSavedPlace(place)" class="hover:underline">
          {{ place.name }}{{ place.region ? `, ${place.region}` : '' }}
        </button>
        <button
          type="button"
          @click="removeSavedPlace(place.id)"
          class="text-indigo-200 hover:text-white font-bold ml-1"
        >
          x
        </button>
      </div>
    </div>

    <!-- Weather Cards -->
    <div class="grid grid-cols-2 gap-4">
      <div v-for="(place, idx) in places" :key="idx">
        <WeatherCard
          :place="place"
          @delete-place="deletePlace"
          :is-saved="savedPlaces.some((p) => p.id === place.placeId)"
          @save-place="savePlace"
        />
      </div>
    </div>
  </main>
</template>
