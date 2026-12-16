<template>
  <v-hover v-slot="{ isHovering }">
    <v-btn
      :to="link.to"
      variant="text"
      :ripple="{ center: true }"
    >
      <v-icon
        size="large"
        :color="isHovering || equalPathTo(link.to) ? linkColor : ''"
      >
        {{ link.icon }}
      </v-icon>
      {{ link.title }}
    </v-btn>
  </v-hover>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import type {
  Link,
} from '~/types/LinkList'

const props = defineProps<{
  link: Link
}>()

const route = useRoute()

// types/Pathable.ts の equalPathTo 相当
const equalPathTo = (path: string): boolean => route.path === path

// Vuetify2形式 'green accent-3' を Vuetify3形式 'green-accent-3' に正規化
const linkColor = computed(() => props.link.color?.replace(/\s+/g, '-'))
</script>
