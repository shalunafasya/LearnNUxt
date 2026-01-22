<script setup>
  definePageMeta({
    layout: 'page'
  })

  useSeoMeta({
    title: 'ISR'
  })

  const { data, refresh } = await useAsyncData(
  'isr-time',
  async () => ({
    time: new Date().toLocaleTimeString(),
    generatedAt: new Date().toISOString()
  }),
  { maxAge: 10 }
)

</script>
<template>
    <PageContainer>
      <div class="p-8">
      <h1 class="text-2xl font-bold mb-2">ISR Page</h1>
      <p class="mt-2 text-sm opacity-70">
        Cached time: {{ data.time }} <br />
        Generated at: {{ data.generatedAt }}
      </p>
      <UButton class="mt-4 px-4 py-2 bg-primary rounded" @click="refresh">Refresh manual</UButton>
    </div>
    </PageContainer>
</template>
