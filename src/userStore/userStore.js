import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
function userStore(set) {
  return {
    user: null,
    userId: null,
    setUserInfo: (userData) => {
      set({ user: userData });
    },

    removeUser: () => {
      set({ user: null });
    },

    setUserId: (id) => {
      set({ userId: id });
    },

    removeUserId: () => {
      set({ userId: null });
    },
  };
}
const createUser = create(devtools(persist(userStore)));
export default createUser;
