<template>
  <v-data-table
    :headers="headers"
    :items="items"
    :loading="!items.length"
    loading-text="Loading..."
    :sort-by="[{ key: 'likes_count', order: 'desc' }]"
  >
    <template
      v-slot:item="{ item }"
    >
      <tr @click="jumpLinkTo(item.url)">
        <td>
          {{ item.title }}
        </td>
        <td>
          <v-chip
            v-for="(tag, j) in item.tags"
            :key="j"
            class="ma-1"
            size="small"
          >
            {{ tag.name }}
          </v-chip>
        </td>
        <td class="text-center">
          {{ item.likes_count }}
        </td>
      </tr>
    </template>
  </v-data-table>
</template>

<script setup lang="ts">
import { jumpLinkTo } from '~/lib/link'

interface QiitaItem {
  title: string
  url: string
  likes_count: number
  tags: Array<{ name: string }>
}

defineProps<{
  items: QiitaItem[]
}>()

const headers = [
  {
    title: 'Title',
    sortable: false,
    key: 'title',
    align: 'center' as const,
  },
  {
    title: 'Tags',
    key: 'tags',
    sortable: false,
    align: 'center' as const,
  },
  {
    title: 'Likes',
    key: 'likes_count',
    align: 'center' as const,
    width: 100,
  },
]
</script>
