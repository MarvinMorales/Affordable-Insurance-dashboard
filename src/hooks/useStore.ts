import { create } from "zustand";
import { Client } from "../types/client";
//import { ClientFormValues } from "../types/client";

interface UserDataInterface {
  email: string;
  id: string;
  password: string;
  name: string;
  lastname: string;
  role: string;
  age: number;
}

// Definir la interfaz para el estado
interface StoreInterface {
  toggleCreateClientModal: boolean;
  isAuthenticated: boolean | null;
  currentProject: string;
  insuredClients: Client[];
  temporaryInsuredClient: Client;
  userData: UserDataInterface;
  logout: () => void;

  updateGlobalState: <K extends keyof StoreInterface>(
    key: K,
    value: StoreInterface[K]
  ) => void;
}

const useStore = create<StoreInterface>((set) => ({
  toggleCreateClientModal: false,
  isAuthenticated: null,
  currentProject: "1",
  insuredClients: [],
  temporaryInsuredClient: {} as Client,
  userData: {
    email: "",
    id: "",
    password: "",
    name: "",
    lastname: "",
    role: "",
    age: 0,
  },
  logout: () => {},

  // Método para actualizar el estado dinámicamente
  updateGlobalState(key, value) {
    set((state) => ({ ...state, [key]: value }));
  },
}));

export default useStore;
