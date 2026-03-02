<template>
  <div class="flex min-h-screen flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-neutral-50 dark:bg-neutral-950">
    <div class="w-full max-w-md space-y-8">
      <div>
        <h2 class="mt-6 text-center text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
          Sign in to VanillaWork
        </h2>
        <p class="mt-2 text-center text-sm text-neutral-600 dark:text-neutral-400">
          Manage your attendance and leave smartly
        </p>
      </div>
      
      <div class="mt-8 space-y-4 bg-white dark:bg-neutral-900 shadow-xl border border-neutral-100 dark:border-neutral-800 rounded-2xl p-8">
        <button
          @click="loginWithGoogle"
          class="group relative flex w-full justify-center rounded-xl border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 px-4 py-3 text-sm font-semibold text-neutral-900 dark:text-white hover:bg-neutral-50 dark:hover:bg-neutral-700 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2 transition-all duration-200"
        >
          <span class="absolute inset-y-0 left-0 flex items-center pl-3">
            <svg class="h-5 w-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              <path d="M1 1h22v22H1z" fill="none"/>
            </svg>
          </span>
          Continue with Google
        </button>

        <div class="relative py-2">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-gray-200 dark:border-neutral-700"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="bg-white dark:bg-neutral-900 px-2 text-gray-500">Or new to Vanilla?</span>
          </div>
        </div>

        <button
          @click="loginWithGoogle"
          class="group relative flex w-full justify-center rounded-xl border border-transparent bg-neutral-900 px-4 py-3 text-sm font-semibold text-white hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2 transition-all duration-200"
        >
          Sign up with Google
        </button>

        <div class="mt-6 text-center text-xs text-neutral-500">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Hide the default nav layout for the login page
definePageMeta({
  layout: false
})

const loginWithGoogle = () => {
  const config = useRuntimeConfig();
  const apiBase = config.public.apiBase || 'http://localhost:4000';
  window.location.href = `${apiBase}/auth/google`;
}
</script>
