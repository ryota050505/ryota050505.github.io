<template>
  <v-app-bar
    app
    color="base"
    elevation="0"
    hide-on-scroll
  >
    <v-container class="py-0 fill-height">
      <MaterialsLogo />

      <MaterialsHeaderLink
        v-for="(link, i) in linkList"
        :key="i"
        :link="link"
      />
    </v-container>
  </v-app-bar>
</template>

<script setup lang="ts">
import {
  LINK_LIST,
} from '~/constants/Header'
import type {
  LinkList,
} from '~/types/LinkList'

const linkList: LinkList = LINK_LIST
</script>
