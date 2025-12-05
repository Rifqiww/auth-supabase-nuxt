<script setup lang="ts">
const user = useSupabaseUser();
const authStore = useAuthStore();
</script>

<template>
  <div
    class="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white gap-4 p-4"
  >
    <h1 class="text-4xl font-bold text-primary-500 mb-2">
      Auth using Nuxt + Supabase
    </h1>

    <div
      class="card flex flex-col gap-4 p-6 bg-gray-800 rounded-xl shadow-lg border border-gray-700 w-full max-w-md text-center"
    >
      <div v-if="user">
        <div class="mb-4">
          <p class="text-gray-300">Welcome back,</p>
          <p class="text-xl font-semibold text-primary-400">{{ user.email }}</p>
        </div>

        <div class="flex flex-col gap-3">
          <NuxtLink to="/profile">
            <Button label="Go to Profile" icon="pi pi-user" class="w-full" />
          </NuxtLink>
          <Button
            label="Logout"
            severity="secondary"
            icon="pi pi-sign-out"
            @click="authStore.logout"
            :loading="authStore.loading"
            class="w-full"
          />
        </div>
      </div>

      <div v-else class="flex flex-col gap-3">
        <p class="text-gray-300 mb-2">Please sign in to continue</p>
        <NuxtLink to="/login">
          <Button label="Login" icon="pi pi-sign-in" class="w-full" />
        </NuxtLink>
        <NuxtLink to="/register">
          <Button
            label="Register"
            severity="secondary"
            icon="pi pi-user-plus"
            class="w-full"
          />
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
