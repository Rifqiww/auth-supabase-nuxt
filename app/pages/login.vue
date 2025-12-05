<script setup lang="ts">
const { email, password, loading, error, handleLogin } = useLogin();
</script>

<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gray-900 text-white p-4"
  >
    <div
      class="card w-full max-w-md bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-700"
    >
      <h2 class="text-2xl font-bold mb-6 text-center text-primary-500">
        Login
      </h2>

      <form @submit.prevent="handleLogin" class="flex flex-col gap-4">
        <div class="flex flex-col gap-2">
          <label for="email" class="text-sm text-gray-400">Email</label>
          <InputText
            id="email"
            v-model="email"
            type="email"
            placeholder="Enter your email"
            class="w-full"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label for="password" class="text-sm text-gray-400">Password</label>
          <Password
            id="password"
            v-model="password"
            :feedback="false"
            toggleMask
            placeholder="Enter your password"
            inputClass="w-full"
            class="w-full"
          />
        </div>

        <div
          v-if="error"
          class="p-3 bg-red-500/20 border border-red-500/50 rounded text-red-200 text-sm"
        >
          {{ error }}
        </div>

        <Button type="submit" label="Sign In" :loading="loading" class="mt-2" />
      </form>

      <div class="mt-6 text-center text-sm text-gray-400">
        Don't have an account?
        <NuxtLink
          to="/register"
          class="text-primary-400 hover:text-primary-300 font-semibold hover:underline"
          >Register</NuxtLink
        >
      </div>
    </div>
  </div>
</template>
