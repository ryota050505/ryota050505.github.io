<template>
  <v-card-title
    style="height: 100%"
    :class="mobile ? 'text-body-2' : 'text-body-1'"
  >
    <slot />
  </v-card-title>
</template>

<script setup lang="ts">
import { useDisplay } from 'vuetify'

const { mobile } = useDisplay()
</script>
