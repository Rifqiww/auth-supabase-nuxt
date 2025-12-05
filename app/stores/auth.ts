import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", () => {
  const user = useSupabaseUser();
  const client = useSupabaseClient();
  const router = useRouter();

  const loading = ref(false);
  const error = ref<string | null>(null);

  const logout = async () => {
    try {
      loading.value = true;
      error.value = null;
      const { error: err } = await client.auth.signOut();
      if (err) throw err;
      router.push("/login");
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  return {
    user,
    loading,
    error,
    logout,
  };
});
