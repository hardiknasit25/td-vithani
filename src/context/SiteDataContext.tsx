import * as React from "react";
import { fallbackBootstrapData } from "@/config/company";
import { apiRequest } from "@/lib/api";
import type { PublicBootstrapData } from "@/types/site";

interface SiteDataContextValue {
  data: PublicBootstrapData;
  loading: boolean;
  refresh: () => Promise<void>;
}

const SiteDataContext = React.createContext<SiteDataContextValue>({
  data: fallbackBootstrapData,
  loading: false,
  refresh: async () => {},
});

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = React.useState<PublicBootstrapData>(
    fallbackBootstrapData
  );
  const [loading, setLoading] = React.useState(true);

  const refresh = React.useCallback(async () => {
    try {
      const fresh = await apiRequest<PublicBootstrapData>(
        "/api/public/bootstrap"
      );
      setData(fresh);
    } catch {
      // Retain fallback data cleanly if API server isn't running
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void refresh();
  }, [refresh]);

  return (
    <SiteDataContext.Provider value={{ data, loading, refresh }}>
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  return React.useContext(SiteDataContext);
}
