<template>
  <v-data-table
    :headers="headers"
    :items="items"
    :items-per-page="5"
    class="elevation-1"
  />
</template>

<script setup lang="ts">
import type { CurrentWeather as CurrentWeatherItem } from '~/types/Weather'

withDefaults(defineProps<{
  items?: CurrentWeatherItem[]
}>(), {
  items: () => [],
})

const headers = [
  {
    title: '都市',
    align: 'start' as const,
    sortable: false,
    key: 'name',
  },
  { title: '現在の気温', key: 'main.temp' },
  { title: '最高気温', key: 'main.temp_max' },
  { title: '最低気温', key: 'main.temp_min' },
  { title: '湿度', key: 'main.humidity' },
  { title: '気圧', key: 'main.pressure' },
]
</script>
