<script setup>
  const count = ref(0)
  definePageMeta({
    ssr : false,
    layout: 'page'
  })

  useSeoMeta({
    title: 'CSR'
  })
</script>
<template>
    <PageContainer>
      <div class="p-8">
      <h1 class="text-2xl font-bold mb-2">CSR Page</h1>
      <p>Halaman ini dirender sepenuhnya di browser.</p>

      <p>Counter: {{ count }}</p>
      <UButton @click="count++">Tambah</UButton>

      <p class="mt-5">"Counter menggunakan state ref yang hanya berjalan di sisi client.
        Perubahan nilai terjadi saat interaksi user tanpa reload halaman, sehingga menjadi contoh implementasi Client Side Rendering (CSR)."</p>
      </div>
    </PageContainer>
</template>
