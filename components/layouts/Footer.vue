<template>
  <v-footer
    app
    absolute
  >
    <v-card
      variant="flat"
      rounded="0"
      class="text-center"
      width="100%"
      color="base"
    >
      <v-card-text>
        <v-btn
          v-for="(icon, i) in contactList"
          :key="i"
          :aria-label="icon.title"
          class="mx-4"
          icon
          @click="jumpLinkTo(icon.to)"
        >
          <v-hover v-slot="{ isHovering }">
            <v-icon
              size="x-large"
              :color="isHovering ? icon.color : ''"
            >
              {{ icon.icon }}
            </v-icon>
          </v-hover>
        </v-btn>
      </v-card-text>

      <v-divider />

      <v-card-text
        class="text-white"
      >
        &copy; 2022<span v-if="new Date().getFullYear() != 2022"> - {{ new Date().getFullYear() }}</span> - りょーた
      </v-card-text>
    </v-card>
  </v-footer>
</template>

<script setup lang="ts">
import {
  FOOTER_CONTACT_LIST,
} from '~/constants/Footer'
import {
  jumpLinkTo,
} from '~/lib/link'

const contactList = FOOTER_CONTACT_LIST
</script>
