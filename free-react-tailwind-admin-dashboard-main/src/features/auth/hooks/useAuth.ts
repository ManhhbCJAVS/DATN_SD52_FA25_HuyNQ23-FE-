import { useAuthMutations } from './useAuthMutations';
// import { useCheckSession } from './useAuthQueries';
import { useAuthStore } from '../stores/auth.store';

export const useAuth = () => {
  console.log('re-render: useAuth');
  const { user, isAuthenticated } = useAuthStore();
  const { login, logout } = useAuthMutations();
  // const sessionQuery = useCheckSession();

  return {
    user,
    isAuthenticated,
    // Actions
    login: login.mutate,
    isLoggingIn: login.isPending,
    logout: logout.mutate,
    isLoggingOut: logout.isPending,
  };
};