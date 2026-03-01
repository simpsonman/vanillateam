import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', () => {
    const token = useCookie('auth_token', { maxAge: 60 * 60 * 24 });
    const user = ref<{ id: string; email: string; name: string } | null>(null);

    const isAuthenticated = computed(() => !!token.value);

    function setToken(newToken: string) {
        token.value = newToken;
    }

    function logout() {
        token.value = null;
        user.value = null;
        navigateTo('/login');
    }

    return {
        token,
        user,
        isAuthenticated,
        setToken,
        logout
    };
});
