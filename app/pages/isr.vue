<script setup>
definePageMeta({
  layout: 'page'
})

useSeoMeta({ title: 'ISR' })

const { data, refresh } = await useAsyncData(
  'isr-page',
  () => $fetch('/api/isr-time'),
  {
    lazy: true,
    default: () => ({
      time: '-',
      generatedAt: '-',
      cacheUntil: '-'
    })
  }
)
</script>

<template>
  <PageContainer>
    <div class="p-8">
      <h1 class="text-2xl font-bold mb-2">ISR Page</h1>
      <p class="mt-2 text-sm opacity-70">
        Cached time: {{ data.time }} <br />
        Generated at: {{ data.generatedAt }} <br />
        Cache valid until: {{ data.cacheUntil }}
      </p>

      <UButton class="mt-4" @click="refresh">
        Revalidate
      </UButton>

      <p class="mt-5">
        Halaman ISR menggunakan cache manual pada server. Data hanya diregenerasi
        ketika cache telah kedaluwarsa atau saat dilakukan revalidasi manual melalui tombol refresh.
      </p>
    </div>
  </PageContainer>
</template>
