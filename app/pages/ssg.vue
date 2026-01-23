<script setup>
  definePageMeta({
      ssr: true,
      nitro: {
        preset: 'static'
      },
    layout: 'page'
  })

  useSeoMeta({
    title: 'SSG'
  })

  const { data } = await useAsyncData('ssg-time', () => {
  return {
    time: new Date().toLocaleTimeString()
  }
})
</script>

<template>
    <PageContainer>
      <div class="p-8">
      <h1 class="text-2xl font-bold mb-2">SSG Page</h1>
      <p>Dirender saat build sekali diawal</p>
      <p class="mt-2 text-sm opacity-70">
        Build time: {{ data.time }}
      </p>
      <p class="mt-5">"Halaman SSG menampilkan waktu yang dihasilkan saat proses build.
        Nilai time tidak berubah saat halaman di-refresh, karena halaman sudah dirender sebelumnya dan disajikan sebagai file statis."</p>
      </div>
    </PageContainer>
</template>
