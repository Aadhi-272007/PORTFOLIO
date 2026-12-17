import { queryOptions, useQuery, useQueryClient } from "@tanstack/react-query";
import { createContext, useContext, useMemo } from "react";
import { adminLogout, getCurrentAdmin } from "@/lib/server-fns";

export const authQuery = queryOptions({
  queryKey: ["auth", "me"],
  queryFn: () => getCurrentAdmin(),
  staleTime: Infinity,
  retry: false,
});

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  const { data, error, isPending } = useQuery(authQuery);
  const value = useMemo(() => ({
    user: data ?? null,
    isAuthenticated: !!data,
    isLoadingAuth: isPending,
    authError: error ? { type: "unknown", message: error.message ?? "Failed to load session" } : null,
    refresh: () => queryClient.fetchQuery({ ...authQuery, staleTime: 0 }),
    logout: async () => {
      await adminLogout();
      queryClient.setQueryData(authQuery.queryKey, null);
      window.location.assign("/");
    },
    navigateToLogin: () => {
      const path = window.location.pathname + window.location.search + window.location.hash;
      window.location.assign("/login?returnTo=" + encodeURIComponent(path));
    },
  }), [data, error, isPending, queryClient]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}
