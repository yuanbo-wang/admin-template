import { defineStore } from "pinia";

interface UserInfo {
  username: string;
  token: string;
}

export const useAuthStore = defineStore("auth", {
  state: (): { user: UserInfo | null } => ({
    user: null,
  }),
  actions: {
    login(username: string, token: string) {
      this.user = { username, token };
    },
    logout() {
      this.user = null;
    },
  },
  getters: {
    isLoggedIn: (state) => !!state.user,
    username: (state) => state.user?.username || "",
  },
});