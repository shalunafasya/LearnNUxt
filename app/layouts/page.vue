<script setup lang="ts">
  const menus = ref([
    { label: 'Home', to: '/'},
    { label: 'About', to: '/about'},
    { label: 'Contact', to: '/contact'}
  ])

  const renderItems = ref([
    { label: 'CSR', to: '/csr' },
    { label: 'SSR', to: '/ssr' },
    { label: 'SSG', to: '/ssg' },
    { label: 'ISR', to: '/isr' }
  ])
</script>

<template>
    <div class="bg-gray-50 text-gray-800 dark:bg-gray-950 dark:text-gray-100 min-h-screen flex flex-col">
    <header class="sticky top-0 w-fullz-3 bg-gray-900/50 border-b border-gray-500/75 h-[68px] flex backdrop-filter backdrop-blur-lg">
      <PageContainer class="flex-1 flex items-center justify-between">
        <NuxtLink to="/" class="font-bold text-lg">
          <span class="text-[#004D98]">FC</span>
          <span class="text-primary">Barcelona</span>
        </NuxtLink>
        <div class="flex gap-4 divide-x-2 divide-gray-500/50 items-center">
          <nav>
            <ul class="flex gap-4 pr-4 items-center">
              <li v-for="menu in menus" :key="menu.label">
                <NuxtLink :to="menu.to" class="hover:text-primary">
                  {{ menu.label }}
                </NuxtLink>
              </li>
              <li>
                <ClientOnly>
                  <UDropdownMenu :items="renderItems">
                    <UButton variant="ghost" color="neutral" icon="i-heroicons-chevron-down" trailing>
                      Rendering Task
                    </UButton>
                  </UDropdownMenu>
                  <template #fallback>
                    <span class="opacity-50">Render</span>
                  </template>
                </ClientOnly>
              </li>
            </ul>
          </nav>
          <div>
            <ToogleMode/>
          </div>
        </div>
      </PageContainer>
    </header>

    <main class="flex-1 flex">
      <slot />
    </main>

    <footer class="border-t border-gray-500/50 h-[38px] flex ">
      <PageContainer class="flex-1 flex items-center">
        <div class="flex-1">
          <span class="text-sm">&copy; 2026</span>
        </div>
        <div>
          <Icon name="fontelico:crown" class="text-primary"/>
        </div>
      </PageContainer>
    </footer>
    </div>
</template>
