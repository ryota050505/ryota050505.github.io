<template>
  <v-app id="inspire">
    <LayoutsHeaderSp v-if="mobile" />
    <LayoutsHeader v-else />

    <v-main class="bg-grey-lighten-3">
      <v-container>
        <v-fade-transition mode="out-in">
          <NuxtPage keepalive />
        </v-fade-transition>
      </v-container>
    </v-main>
    <LayoutsFooter />
  </v-app>
</template>

<script setup lang="ts">
import { useDisplay } from 'vuetify'

const { mobile } = useDisplay()
</script>
