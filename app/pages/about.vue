<script setup lang="ts">
import { dashboardSearchButton } from '#build/ui'
import squad from '~/data/squad.json'

  definePageMeta({
    layout: 'page'
  })

  useSeoMeta({
    title: 'About Me'
  })

  const search = ref('')
  const filteredSquad = computed(() => {
  if (!search.value) return squad

  const keyword = search.value.toLowerCase()
  return squad.filter(p =>
    p.name.toLowerCase().includes(keyword) ||
    p.position.toLowerCase().includes(keyword)
  )
})

  const page = ref(1)
  const pageSize = 6

  const paginatedSquad = computed(() => {
  const start = (page.value - 1) * pageSize
  return filteredSquad.value.slice(start, start + pageSize)


})
</script>

<template>
    <PageContainer>
      <section class="min-h-[calc(100vh-68px)]">
        <h1 class="text-2xl font-bold mb-2 mt-5 text-center">FC Barcelona Squad</h1>
        <div class="flex justify-end mb-3">
          <UInput v-model="search" placeholder="Search player..." icon="i-lucide-search" class="w-64"/>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <UCard v-for="player in paginatedSquad" :key="player.id" variant="subtle" class="text-center">
            <template #header>
              <img :src="player.image" :alt="player.name" class="mx-auto h-40 object-contain"/>
            </template>

            <h3 class="font-bold text-lg mt-2">
              {{ player.name }}
            </h3>

            <p class="text-sm text-gray-500 dark:text-gray-400">
              {{ player.position }}
            </p>
          </UCard>
        </div>
        <div class="flex justify-center mt-6">
        <UPagination
          v-model:page="page"
          :items-per-page="pageSize"
          :total="filteredSquad.length"
          color="neutral"
          variant="subtle"
        />
      </div>
      </section>
      <section class="min-h-[calc(100vh-68px-38px)] flex flex-col justify-center items-center">
        <h1 class="text-2xl font-bold mb-2 mt-5">Spotify Camp Nou</h1>
        <NuxtImg src="/images/barca.jpg" alt="barca stadium"/>
        <br>
      </section>
    </PageContainer>
</template>
