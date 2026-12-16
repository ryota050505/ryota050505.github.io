<template>
  <v-app-bar
    app
    color="base"
    elevation="0"
  >
    <v-container class="py-0 fill-height">
      <MaterialsNavIcon
        v-model:drawer="drawer"
      />

      <MaterialsLogo />

      <MaterialsNavList
        v-model:drawer="drawer"
      >
        <template
          v-for="(link, i) in linkList"
          :key="i"
        >
          <MaterialsHeaderLinkSp
            :link="link"
          />
        </template>
      </MaterialsNavList>
    </v-container>
  </v-app-bar>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import {
  LINK_LIST,
} from '~/constants/Header'
import type {
  LinkList,
} from '~/types/LinkList'

const linkList: LinkList = LINK_LIST
const drawer = ref(false)
</script>
