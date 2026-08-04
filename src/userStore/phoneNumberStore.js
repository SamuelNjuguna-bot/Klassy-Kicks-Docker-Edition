import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";

function phoneStore(set) {
  return {
    phone: null,
    setPhoneNumber: (phoneNumber) => {
      set({
        phone: phoneNumber,
      });
    },
  };
}
const phoneNumber = create(devtools(persist(phoneStore)));
export default phoneNumber;
