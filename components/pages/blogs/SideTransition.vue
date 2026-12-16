<template>
  <div class="mb-5">
    <v-menu transition="scroll-y-transition">
      <template
        #activator="{ props: menuProps }"
      >
        <v-tooltip
          location="bottom"
        >
          <template
            #activator="{ props: tooltipProps }"
          >
            <v-btn
              style="text-transform: none"
              v-bind="{ ...tooltipProps, ...menuProps }"
              width="100%"
            >
              <v-icon>{{ icon }}</v-icon>{{ displayText }}
            </v-btn>
          </template>
          <span>
            {{ toolTipText }}
          </span>
        </v-tooltip>
      </template>
      <v-list>
        <v-list-item
          v-for="(item, i) in items"
          :key="i"
          @click="item.func(item.text)"
        >
          <v-list-item-title
            class="text-center"
          >
            {{ item.text + (item.count !== 0 ? '(' + item.count + ')' : '') }}
          </v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  displayText: string
  toolTipText: string
  items: Array<{ text: string, count: number, func: (text: string) => void }>
  icon?: string
}>()
</script>
