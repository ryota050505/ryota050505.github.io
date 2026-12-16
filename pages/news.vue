<template>
  <v-row>
    <v-col
      v-if="!mobile"
      cols="2"
    />

    <v-col
      :cols="!mobile ? 8 : 12"
    >
      <v-container>
        <v-tabs
          v-model="tab"
          show-arrows
          color="teal-lighten-3"
        >
          <v-tab value="qiita">
            Qiita
          </v-tab>
          <v-tab value="weather">
            Weather
          </v-tab>
        </v-tabs>

        <v-window v-model="tab">
          <v-window-item value="qiita">
            <PagesNewsQiita
              :items="qiita"
            />
          </v-window-item>
          <v-window-item value="weather">
            <v-select
              v-model="selected"
              :items="selectorItem"
              label="Prefectual Seat"
            />
            <PagesNewsOnecallWeather
              :item="onecallWeather"
              :city="selected"
            />
          </v-window-item>
        </v-window>
      </v-container>
    </v-col>

    <v-col
      v-if="!mobile"
      cols="2"
    />
  </v-row>
</template>

<script setup lang="ts">
import { useDisplay } from 'vuetify'
import { PREFECTURE_LIST } from '~/constants/Weather'
import {
  getQiitaPosts,
} from '~/lib/qiitaApi'
import {
  fetchOnecallWeatherInfo,
} from '~/lib/weatherApi'

usePageHead('News', 'Qiitaや天気情報など、様々な情報をここにまとめて、暇なときに見られるようにするためのページです。')

const { mobile } = useDisplay()
const config = useRuntimeConfig()

const selected = ref<string>(PREFECTURE_LIST.KYOTO)
const selectorItem = Object.entries(PREFECTURE_LIST).map(([_, value]) => value)
const tab = ref('qiita')
const qiita = ref<any[]>([])
const onecallWeather = ref<any>({})

onMounted(() => {
  getQiitaPosts(config.public.QIITA_ENDPOINT_URL as string, config.public.QIITA_API_KEY as string)
    .then((res: any) => {
      qiita.value = res ?? []
    })

  fetchOnecallWeatherInfo(config.public.WEATHER_ENDPOINT_URL as string, config.public.WEATHER_API_KEY as string, PREFECTURE_LIST.KYOTO)
    .then((res: any) => {
      onecallWeather.value = res ?? {}
    })
})

watch(selected, () => {
  fetchOnecallWeatherInfo(config.public.WEATHER_ENDPOINT_URL as string, config.public.WEATHER_API_KEY as string, selected.value)
    .then((res: any) => {
      onecallWeather.value = res ?? {}
    })
})
</script>
