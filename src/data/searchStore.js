import { create } from "zustand";

function searchStore(set) {
  return {
    searchItem: [],
    setSearchItem: (newSearchItem) => {
      set({ searchItem: newSearchItem });
    },
  };
}

const useSearchStore = create(searchStore, { name: "userSearchStore" });
export default useSearchStore;
