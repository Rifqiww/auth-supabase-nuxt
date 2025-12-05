export const useRegister = () => {
  const client = useSupabaseClient();
  const email = ref("");
  const username = ref("");
  const phone = ref("");
  const password = ref("");
  const loading = ref(false);
  const error = ref<string | null>(null);
  const success = ref(false);

  const handleRegister = async () => {
    try {
      loading.value = true;
      error.value = null;
      success.value = false;

      const { error: err } = await client.auth.signUp({
        email: email.value,
        password: password.value,
        options: {
          data: {
            full_name: username.value,
            phone: phone.value,
          },
        },
      });

      if (err) throw err;

      success.value = true;
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  return {
    email,
    username,
    phone,
    password,
    loading,
    error,
    success,
    handleRegister,
  };
};
