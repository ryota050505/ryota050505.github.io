<template>
  <v-card
    class="my-3"
  >
    <v-tabs
      v-model="tab"
      bg-color="slategrey"
    >
      <v-tab
        v-for="item in items"
        :key="item"
        :value="item"
      >
        {{ item }}
      </v-tab>
    </v-tabs>

    <v-window v-model="tab">
      <v-window-item
        v-for="item in items"
        :key="item"
        :value="item"
      >
        <v-card variant="flat">
          <v-card-text><slot :name="item" /></v-card-text>
        </v-card>
      </v-window-item>
    </v-window>
  </v-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(defineProps<{
  items?: string[]
}>(), {
  items: () => [],
})

const tab = ref<string>(props.items[0] ?? '')
</script>
