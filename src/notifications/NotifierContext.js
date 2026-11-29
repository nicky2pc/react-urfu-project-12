import { createContext, useContext } from "react";

export const NotifierContext = createContext(null);

export const useNotifier = () => useContext(NotifierContext);
