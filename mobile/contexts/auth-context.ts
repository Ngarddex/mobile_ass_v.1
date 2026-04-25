import axios from "@/api/axios";
import { setToken } from "@/services/auth-storage";
import { create } from "zustand";

interface User {
  name: string;
  email: string;
  image: string | null;
}

interface LoginData {
  email: string;
  password: string;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  image: string | null;
}

interface AuthState {
  user: User | null;
  getUser: () => Promise<void>;
  login: (data: LoginData) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuth = create<AuthState>((set, get) => ({
  user: null,

  getUser: async () => {
    try {
      const { data } = await axios.get("/user");
      set({ user: data });
    } catch (error) {
      console.log(error);
    }
  },

  login: async (data) => {
    try {
      const response = await axios.post("/login", data);
      await setToken(response.data.token);
      get().getUser();
    } catch (error: any) {
      alert(error.response?.data?.message ?? "Login failed.");
    }
  },

  register: async (data) => {
    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("password", data.password);
      formData.append("password_confirmation", data.password_confirmation);

      if (data.image) {
        // ✅ On web, fetch the blob URL and convert to a File
        const response = await fetch(data.image);
        const blob = await response.blob();
        const file = new File([blob], "profile.jpg", { type: blob.type });
        formData.append("image", file);
      }

      const response = await axios.post("/register", formData);

      await setToken(response.data.token);
      get().getUser();
    } catch (error: any) {
      alert(error.response?.data?.message ?? "Registration failed.");
    }
  },

  logout: async () => {
    try {
      await axios.post("/logout");
      await setToken(null);
      set({ user: null });
    } catch (error) {
      console.log(error);
    }
  },
}));