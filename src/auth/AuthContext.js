import { createContext, useContext } from "react";
import { useStore } from "zustand";

export const AuthContext = createContext(null);

export const useAuth = () => {
  const { store, logIn, logOut } = useContext(AuthContext);
  const user = useStore(store, (state) => state.user);
  return { user, logIn, logOut };
};
