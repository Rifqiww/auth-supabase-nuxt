<script setup lang="ts">
definePageMeta({
  middleware: "auth",
});

const authStore = useAuthStore();
const user = useSupabaseUser();
const client = useSupabaseClient();
const router = useRouter();

const profile = ref<{
  username: string;
  full_name: string;
  avatar_url: string;
  phone: string;
} | null>(null);
const loading = ref(true);

const goBack = () => {
  router.back();
};

onMounted(async () => {
  if (!user.value) return;

  try {
    loading.value = true;
    const { data, error } = await client
      .from("profiles")
      .select("username, full_name, avatar_url, phone")
      .eq("id", user.value.id)
      .single();

    if (error && error.code !== "PGRST116") throw error;
    profile.value = data;
  } catch (error) {
    console.error("Error fetching profile:", error);
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div
    class="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-4"
  >
    <div
      class="relative card w-full max-w-md bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-700"
    >
      <div
        class="w-full max-w-md mb-4 flex justify-start absolute -top-12 left-0"
      ></div>
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-2xl font-bold text-primary-500">Profile</h2>
        <NuxtLink to="/" class="text-gray-400 hover:text-white">
          <i class="pi pi-home text-xl"></i>
        </NuxtLink>
      </div>

      <div v-if="user" class="flex flex-col gap-6">
        <div class="flex flex-col items-center gap-4">
          <div class="relative">
            <div
              class="w-24 h-24 rounded-full bg-gray-700 border-4 border-gray-800 flex items-center justify-center overflow-hidden"
            >
              <img
                v-if="profile?.avatar_url"
                :src="profile.avatar_url"
                alt="Profile"
                class="w-full h-full object-cover"
              />
              <span v-else class="text-3xl font-bold text-gray-400">
                {{
                  profile?.username?.charAt(0).toUpperCase() ||
                  user.email?.charAt(0).toUpperCase()
                }}
              </span>
            </div>
          </div>
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm text-gray-400">Username</label>
          <div
            class="p-3 bg-gray-900 rounded border border-gray-700 text-gray-200"
          >
            {{
              profile?.username ||
              user.user_metadata?.username ||
              user.user_metadata?.full_name ||
              "No username set"
            }}
          </div>
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm text-gray-400">Your Email</label>
          <div
            class="p-3 bg-gray-900 rounded border border-gray-700 text-gray-200"
          >
            {{ user.email }}
          </div>
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm text-gray-400">Phone Number</label>
          <div
            class="p-3 bg-gray-900 rounded border border-gray-700 text-gray-200"
          >
            {{
              profile?.phone ||
              user.user_metadata?.phone ||
              user.phone ||
              "No phone number set"
            }}
          </div>
        </div>

        <div class="pt-4 border-t border-gray-700">
          <Button
            label="Logout"
            severity="danger"
            icon="pi pi-sign-out"
            @click="authStore.logout"
            :loading="authStore.loading"
            class="w-full"
          />
        </div>
      </div>

      <div v-else class="text-center py-8">
        <p class="text-gray-400">Loading profile...</p>
      </div>
    </div>
  </div>
</template>
