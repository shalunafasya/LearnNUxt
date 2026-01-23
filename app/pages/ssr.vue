<script lang="ts" setup>
  const count = ref(0)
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
      <p>Dirender di server tiap request</p>
      <p class="mt-2 text-sm opacity-70">
        Render time: {{ new Date().toLocaleTimeString() }}
      </p>
      <p class="mt-5">"Halaman SSR menampilkan waktu render yang dihasilkan langsung dari server.
         Nilai time berubah setiap request, menunjukkan bahwa proses rendering dilakukan ulang di server sebelum halaman dikirim ke client."</p>
    </div>
    </PageContainer>
</template>
