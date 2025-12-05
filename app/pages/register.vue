<script setup lang="ts">
const {
  email,
  username,
  phone,
  password,
  loading,
  error,
  success,
  handleRegister,
} = useRegister();
</script>

<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gray-900 text-white p-4"
  >
    <div
      class="card w-full max-w-md bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-700"
    >
      <h2 class="text-2xl font-bold mb-6 text-center text-primary-500">
        Register
      </h2>

      <div v-if="success" class="flex flex-col items-center gap-4 py-8">
        <i class="pi pi-check-circle text-green-500 text-5xl"></i>
        <p class="text-center text-gray-300">
          Registration successful! Please check your email to confirm your
          account.
        </p>
        <NuxtLink to="/login">
          <Button label="Go to Login" />
        </NuxtLink>
      </div>

      <form v-else @submit.prevent="handleRegister" class="flex flex-col gap-4">
        <div class="flex flex-col gap-2">
          <label for="username" class="text-sm text-gray-400">Username</label>
          <InputText
            id="username"
            v-model="username"
            type="text"
            placeholder="Enter your username"
            class="w-full"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label for="phone" class="text-sm text-gray-400">Phone Number</label>
          <InputText
            id="phone"
            v-model="phone"
            type="tel"
            placeholder="Enter your phone number"
            class="w-full"
          />
        </div>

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
            toggleMask
            placeholder="Choose a password"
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

        <Button type="submit" label="Sign Up" :loading="loading" class="mt-2" />
      </form>

      <div v-if="!success" class="mt-6 text-center text-sm text-gray-400">
        Already have an account?
        <NuxtLink
          to="/login"
          class="text-primary-400 hover:text-primary-300 font-semibold hover:underline"
          >Login</NuxtLink
        >
      </div>
    </div>
  </div>
</template>
