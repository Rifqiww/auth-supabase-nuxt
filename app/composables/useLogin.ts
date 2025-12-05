export const useLogin = () => {
  const client = useSupabaseClient();
  const router = useRouter();

  const email = ref("");
  const password = ref("");
  const loading = ref(false);
  const error = ref<string | null>(null);

  const handleLogin = async () => {
    try {
      loading.value = true;
      error.value = null;

      const { error: err } = await client.auth.signInWithPassword({
        email: email.value,
        password: password.value,
      });

      if (err) throw err;

      router.push("/");
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  return {
    email,
    password,
    loading,
    error,
    handleLogin,
  };
};
