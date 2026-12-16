<template>
  <v-img
    :src="resolveImg(imgSrc)"
    class="my-5 mx-5"
    style="position: relative;"
    max-height="50vh"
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
