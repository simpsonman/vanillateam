<template>
  <div class="flex h-screen w-full items-center justify-center bg-gray-50 dark:bg-neutral-950">
    <div class="text-center">
      <div class="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" role="status">
        <span class="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]"
          >Loading...</span
        >
      </div>
      <p class="mt-4 text-sm text-gray-500">Checking authentication...</p>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const authStore = useAuthStore();

onMounted(() => {
  const token = route.query.token as string;

  if (token) {
    authStore.setToken(token);
    // In a real app we would decode JWT or ask backend for user details
    // using this token.
    navigateTo('/');
  } else {
    // If no token was found, retreat to login
    navigateTo('/login');
  }
});
</script>
