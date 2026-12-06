import * as React from "react";
import { siteBootstrapData } from "@/config/company";
import type { PublicBootstrapData } from "@/types/site";

interface SiteDataContextValue {
  data: PublicBootstrapData;
}

const SiteDataContext = React.createContext<SiteDataContextValue>({
  data: siteBootstrapData,
});

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  return (
    <SiteDataContext.Provider value={{ data: siteBootstrapData }}>
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  return React.useContext(SiteDataContext);
}
