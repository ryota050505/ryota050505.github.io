<template>
  <div>
    {{ format(new Date(tatgetDate), 'yyyy.MM.dd') }}
  </div>
</template>

<script setup lang="ts">
import { format } from 'date-fns'

defineProps<{
  tatgetDate: string
}>()
</script>
