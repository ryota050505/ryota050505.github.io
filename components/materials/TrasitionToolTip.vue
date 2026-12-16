<template>
  <v-tooltip
    :location="isBottom ? 'bottom' : 'top'"
  >
    <template
      #activator="{ props }"
    >
      <v-btn
        :aria-label="ariaLabel"
        :to="to"
        :icon="isIcon"
        v-bind="props"
      >
        <slot
          name="top"
        />
      </v-btn>
    </template>
    <slot
      name="tooltip"
    />
  </v-tooltip>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  to: string | object
  isIcon?: boolean
  isBottom?: boolean
  ariaLabel: string
}>(), {
  isIcon: false,
  isBottom: false,
})
</script>
