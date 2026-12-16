<template>
  <v-app-bar-nav-icon
    aria-label="NavIcon"
    @click="updateDrawer()"
  />
</template>

<script setup lang="ts">
const drawer = defineModel<boolean>('drawer', { required: true })

const updateDrawer = () => {
  drawer.value = true
}
</script>
