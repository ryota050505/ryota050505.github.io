<template>
  <v-avatar class="mr-10" color="grey-darken-1" size="32">
    <v-img
      :src="resolveImg('takoyaki.png')"
    />
  </v-avatar>
</template>

<script setup lang="ts">
import { resolveImg } from '~/lib/img'
</script>
