export default defineNuxtRouteMiddleware((to) => {
    const authStore = useAuthStore();

    if (!authStore.isAuthenticated && to.path !== '/login' && !to.path.startsWith('/auth/')) {
        return navigateTo('/login');
    }

    if (authStore.isAuthenticated && to.path === '/login') {
        return navigateTo('/');
    }
});
