<template>
  <v-sheet
    max-width="800"
    class="mx-auto"
  >
    <v-radio-group
      v-model="selectedWeatherType"
      inline
    >
      <v-radio
        label="Daily"
        :value="FetchType.DAILY"
      />
      <v-radio
        label="Hourly"
        :value="FetchType.HOURLY"
      />
    </v-radio-group>
    <v-slide-group
      v-if="item?.current"
      center-active
      class=""
    >
      <v-slide-item
        v-slot="{ isSelected, toggle }"
      >
        <PagesNewsWeatherCard
          :city="city"
          :weather="current"
          :active="isSelected"
          :toggle="toggle"
        />
      </v-slide-item>
      <v-slide-item
        v-for="(weatherItem, i) in Weather"
        :key="i"
        v-slot="{ isSelected, toggle }"
      >
        <PagesNewsWeatherCard
          :city="city"
          :weather="weatherItem"
          :active="isSelected"
          :toggle="toggle"
        />
      </v-slide-item>
    </v-slide-group>
  </v-sheet>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  FetchType,
  type Current,
  type Daily,
  type Hourly,
  type OnecallWeather,
} from '~/types/Weather'

const props = defineProps<{
  item?: OnecallWeather
  city?: string
}>()

const selectedWeatherType = ref<FetchType>(FetchType.DAILY)

const WeatherType = computed<FetchType>(() => selectedWeatherType.value)

const current = computed<Current | undefined>(() => props.item?.current)

const daily = computed<Daily[]>(() => props.item?.daily ?? [])

const hourly = computed<Hourly[]>(() => props.item?.hourly ?? [])

const Weather = computed<Daily[] | Hourly[]>(() => {
  switch (WeatherType.value) {
    case FetchType.DAILY:
      return daily.value
    case FetchType.HOURLY:
      return hourly.value
    default:
      throw new Error('No such WeatherType => ' + WeatherType.value)
  }
})
</script>
