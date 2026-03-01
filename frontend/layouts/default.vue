<template>
  <div class="h-full w-full">
    <!-- Navbar -->
    <header class="border-b bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800">
      <div class="flex h-16 items-center px-4 md:px-6">
        <a class="flex items-center gap-2 font-semibold" href="#">
          <span class="">VanillaWork</span>
        </a>
        <nav class="ml-auto flex gap-4 sm:gap-6">
          <a class="text-sm font-medium hover:underline underline-offset-4" href="#">
            Dashboard
          </a>
          <a class="text-sm font-medium hover:underline underline-offset-4" href="#">
            Leave
          </a>
        </nav>
      </div>
    </header>
    
    <!-- Main Content -->
    <main class="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
// default layout
</script>
