<template>
  <div class="text-center text-black">
    <h1 v-if="error?.statusCode === 404">
      {{ pageNotFound }}
    </h1>
    <h1 v-else>
      {{ otherError }}
    </h1>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const pageNotFound = 'お探しのページは存在しません'
const otherError = '予期せぬエラーが起こりました'

usePageHead(
  'エラーページ',
  props.error?.statusCode === 404 ? pageNotFound : otherError,
)
</script>

<style scoped>
h1 {
  font-size: 20px;
}
</style>
