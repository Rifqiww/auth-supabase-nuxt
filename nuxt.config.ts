import Aura from "@primevue/themes/aura";
import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  modules: [
    "@nuxt/content",
    "@nuxt/eslint",
    "@nuxt/icon",
    "@nuxt/image",
    "@nuxt/hints",
    "@nuxt/fonts",
    "@nuxt/scripts",
    "@nuxtjs/supabase",
    "@primevue/nuxt-module",
    "@pinia/nuxt",
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  imports: {
    dirs: ["stores"],
  },

  css: ["primeicons/primeicons.css", "./app/assets/css/main.css"],

  primevue: {
    options: {
      theme: {
        preset: Aura,
      },
    },
  },

  supabase: {
    redirect: false,
  },
});
