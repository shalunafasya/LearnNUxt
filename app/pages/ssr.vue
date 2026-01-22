<script lang="ts" setup>
  definePageMeta({
    layout: 'page'
  })

  useSeoMeta({
    title: 'SSR'
  })
</script>
<template>
    <PageContainer>
      <div class="p-8">
      <h1 class="text-2xl font-bold mb-2">SSR Page</h1>
      <p class="mt-2 text-sm opacity-70">
        Render time: {{ new Date().toLocaleTimeString() }}
      </p>
    </div>
    </PageContainer>
</template>
