<template>
  <v-hover
    v-slot="{ isHovering }"
  >
    <v-list-item
      :to="link.to"
      :ripple="{ center: true }"
    >
      <v-btn
        variant="text"
        :ripple="false"
      >
        <v-icon
          :color="isHovering || equalPathTo(link.to) ? linkColor : ''"
        >
          {{ link.icon }}
        </v-icon>
        <v-list-item-title v-text="link.title" />
      </v-btn>
    </v-list-item>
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
