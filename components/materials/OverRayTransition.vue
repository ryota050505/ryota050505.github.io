<template>
  <v-fade-transition>
    <v-overlay
      v-if="hover"
      :model-value="hover"
      :z-index="0"
      contained
      scrim="black"
    >
      <div
        class="text-center"
        style="font-weight: bold;"
      >
        <slot />
      </div>
    </v-overlay>
  </v-fade-transition>
</template>

<script setup lang="ts">
defineProps<{
  hover: boolean
}>()
</script>
