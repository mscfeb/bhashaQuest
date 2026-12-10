import { useEffect, useState } from "react";

/**
 * @template T
 * @param {(options: {force: boolean}) => Promise<T>} load Stable request function.
 */
export function usePageRequest(load) {
  const [refreshRequest, setRefreshRequest] = useState(null);
  const [settled, setSettled] = useState(null);
  const refresh = refreshRequest?.load === load ? refreshRequest : null;

  useEffect(() => {
    let active = true;

    async function run() {
      try {
        const data = await load({ force: refresh !== null });
        if (active) setSettled({ load, refresh, data, error: "" });
      } catch (error) {
        if (!active) return;
        setSettled((previous) => ({
          load,
          refresh,
          data: previous?.load === load ? previous.data : null,
          error: error instanceof Error ? error.message : "Unable to load this page.",
        }));
      }
    }

    run();
    return () => { active = false; };
  }, [load, refresh]);

  const current = settled?.load === load ? settled : null;
  const loading = !current || current.refresh !== refresh;
  return {
    data: current?.data ?? null,
    loading,
    error: loading ? "" : current.error,
    reload: () => setRefreshRequest({ load }),
  };
}
