<template>
  <v-navigation-drawer
    v-model="drawer"
    :scrim="false"
  >
    <v-list
      nav
      density="compact"
    >
      <slot />
    </v-list>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
const drawer = defineModel<boolean>('drawer', { required: true })
</script>
