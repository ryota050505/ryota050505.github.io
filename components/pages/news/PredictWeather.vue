<template>
  <v-card
    class="mx-auto"
    max-width="400"
  >
    <v-list-item>
      <v-list-item-title class="text-h5">
        {{ items?.city?.name }}
      </v-list-item-title>
      <v-list-item-subtitle>Mon, 12:30 PM, Mostly sunny</v-list-item-subtitle>
    </v-list-item>

    <v-card-text>
      <v-row align="center">
        <v-col
          class="text-h2"
          cols="6"
        >
          23&deg;C
        </v-col>
        <v-col cols="6">
          <v-img
            src="https://cdn.vuetifyjs.com/images/cards/sun.png"
            alt="Sunny image"
            width="92"
          />
        </v-col>
      </v-row>
    </v-card-text>

    <v-list-item>
      <template #prepend>
        <v-icon>mdi-send</v-icon>
      </template>
      <v-list-item-subtitle>23 km/h</v-list-item-subtitle>
    </v-list-item>

    <v-list-item>
      <template #prepend>
        <v-icon>mdi-cloud-download</v-icon>
      </template>
      <v-list-item-subtitle>48%</v-list-item-subtitle>
    </v-list-item>

    <v-slider
      v-model="time"
      :max="6"
      :step="1"
      :ticks="tickLabels"
      class="mx-4"
      show-ticks="always"
    />

    <v-list class="transparent">
      <v-list-item
        v-for="(item, i) in items?.list ?? []"
        :key="i"
      >
        <template #prepend>
          <v-icon>{{ item.weather[0]?.icon }}</v-icon>
        </template>
        <v-list-item-title>{{ item.dt_txt }}</v-list-item-title>
        <v-list-item-subtitle class="text-right">
          {{ item.main.temp_min + '&deg;C' + '/' + item.main.temp_max + '&deg;C' }}
        </v-list-item-subtitle>
      </v-list-item>
    </v-list>
  </v-card>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ForestWeather } from '~/types/Weather'

const props = defineProps<{
  items?: ForestWeather
}>()

const model = ref(0)

const time = ref(0)

const labels = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA']

// Vuetify3 の v-slider ticks は Record<number, string> 形式で渡す
const tickLabels = computed<Record<number, string>>(() =>
  Object.fromEntries(labels.map((label, i) => [i, label])),
)

const gradients = [
  ['#222'],
  ['#42b3f4'],
  ['red', 'orange', 'yellow'],
  ['purple', 'violet'],
  ['#00c6ff', '#F0F', '#FF0'],
  ['#f72047', '#ffd200', '#1feaea'],
]

const showItem = computed(() => {
  const result = (props.items?.list ?? []).map(cloud => cloud.main.temp)
  return sliceByNumber(result, 5)
})

const showLabel = computed(() => {
  const result = (props.items?.list ?? []).map(cloud => cloud.dt_txt)
  return sliceByNumber(result, 5)
})

function sliceByNumber<T>(array: T[], number: number): T[][] {
  const length = Math.ceil(array.length / number)
  const res = new Array(length).fill(0).map((_, i) => array.slice(i * number, (i + 1) * number))
  return res
}

const headers = [
  { title: '現在の気温', key: 'main.temp' },
  { title: '最高気温', key: 'main.temp_max' },
  { title: '最低気温', key: 'main.temp_min' },
  { title: '湿度', key: 'main.humidity' },
  { title: '気圧', key: 'main.pressure' },
  { title: '風速', key: 'wind.speed' },
  { title: '日時', key: 'dt_txt' },
]

function getColor(temp: number) {
  if (temp < 10) return 'blue'
  else if (temp < 20) return 'green'
  else if (temp < 25) return 'orange'
  else return 'red'
}
</script>
