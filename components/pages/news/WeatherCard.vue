<template>
  <v-card
    v-if="weather"
    class="ma-4"
    width="250"
    @click="toggle"
  >
    <v-list>
      <v-list-item>
        <v-list-item-title class="text-h5">
          {{ city }} {{ implementsCurrent(weather) ? '(現在)' : '' }}
        </v-list-item-title>
        <v-list-item-subtitle>{{ showTime }}</v-list-item-subtitle>
        <v-list-item-subtitle>{{ description }}</v-list-item-subtitle>
      </v-list-item>
    </v-list>

    <v-card-text>
      <v-row align="center">
        <v-col
          class="text-h6"
          cols="6"
        >
          <span
            v-if="implementsDaily(weather)"
          >
            {{ Math.ceil(weather.temp.min) + '&deg;C' + '/' + Math.ceil(weather.temp.max) + '&deg;C' }}
          </span>
          <span
            v-else-if="implementsCurrent(weather) || implementsHourly(weather)"
          >
            {{ Math.ceil(weather.temp) + '&deg;C' }}
          </span>
        </v-col>
        <v-col cols="6">
          <v-img
            :src="`http://openweathermap.org/img/wn/${Icon}@2x.png`"
            alt="Sunny image"
            width="92"
          />
        </v-col>
      </v-row>
    </v-card-text>

    <v-list>
      <v-list-item>
        <template #prepend>
          <v-icon>mdi-send</v-icon>
        </template>
        <v-list-item-subtitle>{{ weather.wind_speed }} m/s</v-list-item-subtitle>
      </v-list-item>

      <v-list-item>
        <template #prepend>
          <v-icon>mdi-cloud-outline</v-icon>
        </template>
        <v-list-item-subtitle>{{ weather.clouds }}%</v-list-item-subtitle>
      </v-list-item>

      <v-list-item>
        <template #prepend>
          <v-icon>mdi-cloud-download</v-icon>
        </template>
        <v-list-item-subtitle>{{ weather.pressure }} hPa</v-list-item-subtitle>
      </v-list-item>

      <v-list-item>
        <template #prepend>
          <v-icon>mdi-water-percent</v-icon>
        </template>
        <v-list-item-subtitle>{{ weather.humidity }}%</v-list-item-subtitle>
      </v-list-item>

      <v-list-item
        v-if="implementsDaily(weather) || implementsHourly(weather)"
      >
        <template #prepend>
          <v-icon>mdi-weather-rainy</v-icon>
        </template>
        <v-list-item-subtitle>{{ Pop }}%</v-list-item-subtitle>
      </v-list-item>
    </v-list>
  </v-card>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type {
  Base,
  Current,
  Daily,
  Hourly,
} from '~/types/Weather'

const props = defineProps<{
  weather?: Base
  active?: boolean
  toggle?: () => void
  city?: string
}>()

const currentDateTime = computed(() => new Date((props.weather?.dt ?? 0) * 1000))

const temp = computed(() => {
  if (implementsCurrent(props.weather) || implementsHourly(props.weather)) {
    return Math.ceil(props.weather.temp) + '&deg;C'
  }
  else if (implementsDaily(props.weather)) {
    return Math.ceil(props.weather.temp.min) + '&deg;C' + '/' + Math.ceil(props.weather.temp.max) + '&deg;C'
  }
  return undefined
})

const description = computed(() => props.weather?.weather?.[0]?.description ?? '')

const showTime = computed<string>(() => {
  if (!props.weather) {
    return ''
  }
  const date = currentDateTime.value
  const dateString = date.toDateString()
  const timeString = date.getHours() + ':' + date.getMinutes() + ':' + date.getSeconds()
  return ((implementsCurrent(props.weather) || implementsHourly(props.weather)) ? dateString + ' ' + timeString : dateString)
})

const Icon = computed(() => props.weather?.weather?.[0]?.icon ?? '')

const Pop = computed(() => {
  if (implementsDaily(props.weather) || implementsHourly(props.weather)) {
    return props.weather.pop * 100
  }
  return null
})

// タイプガード
function implementsCurrent(arg: unknown): arg is Current {
  return arg !== null &&
    typeof arg === 'object' &&
    typeof (arg as Current).pop === 'undefined' &&
    typeof (arg as Current).temp === 'number'
}

function implementsDaily(arg: unknown): arg is Daily {
  return arg !== null &&
    typeof arg === 'object' &&
    typeof (arg as Daily).pop === 'number' &&
    typeof (arg as Daily).temp === 'object'
}

function implementsHourly(arg: unknown): arg is Hourly {
  return arg !== null &&
    typeof arg === 'object' &&
    typeof (arg as Hourly).pop === 'number' &&
    typeof (arg as Hourly).temp === 'number'
}
</script>
