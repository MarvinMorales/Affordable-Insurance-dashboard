import { useCallback, useEffect, useState } from "react";
import { requestClientList } from "../services/clientsService";
import { GenericError } from "../types";
import useStore from "./useStore";

export default function useRequestClientList() {
  const { updateGlobalState, isAuthenticated } = useStore();

  const [finalError, setFinalError] = useState<GenericError | string | null>(
    null
  );

  const [finalData, setFinalData] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchClientList = useCallback(async () => {
    setLoading(true);
    setFinalError(null);

    try {
      const { success, data, error } = await requestClientList();

      if (!success) {
        setFinalError(error || "An unexpected error occurred");
        setFinalData([]);
      } else {
        updateGlobalState("insuredClients", data.result)
        setFinalData(data.result);
      }
    } catch (err) {
      setFinalError("Failed to fetch data");
      setFinalData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) fetchClientList();
  }, [fetchClientList, isAuthenticated]);

  return { finalData, finalError, loading, refetch: fetchClientList };
}
