
import useMyStore from './useMyStore';

// ==========================================
// CUSTOM AUTHENTICATION HOOK
// ==========================================

export default function useAuth() {

  const {
    user,
    isAuthenticated,
    login,
    signup,
    logout
  } = useMyStore();

  // Return authentication data and methods
  return {
    user,
    isAuthenticated,
    login,
    signup,
    logout
  };
}
