<template>
  <v-img
    :src="resolveImg(imgSrc)"
    :aspect-ratio="16 / 9"
  >
    <slot />
  </v-img>
</template>

<script setup lang="ts">
import { resolveImg } from '~/lib/img'

defineProps<{
  imgSrc: string
}>()
</script>
