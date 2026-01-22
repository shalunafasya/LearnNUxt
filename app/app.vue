<script setup lang="ts">
  useSeoMeta({
    titleTemplate: '%s | El Barca'
  })
</script>

<template>
  <NuxtLoadingIndicator color="red" :throttle="0"/>
    <NuxtLayout>
        <NuxtPage />
    </NuxtLayout>
</template>
