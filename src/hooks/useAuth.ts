import { useAuthContext } from "../context/AuthContext";

// Thin named re-export so components import `useAuth` (the conventional hook
// name) without needing to know it's backed by context internally.
export const useAuth = useAuthContext;
