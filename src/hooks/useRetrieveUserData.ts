import { useCallback, useLayoutEffect } from "react";
import { retireveUserData } from "../services/authService";
import useStore from "./useStore";

export default function useRetrieveUserData() {
  const { updateGlobalState } = useStore();

  const getUserData = useCallback(async () => {
    const { success, data } = await retireveUserData();

    if (!success) {
      updateGlobalState("isAuthenticated", false);
      return;
    }

    updateGlobalState("isAuthenticated", true);
    updateGlobalState("userData", data);
  }, []);

  useLayoutEffect(() => {
    setTimeout(() => {
      getUserData();
    }, 2000);
  }, []);
}
