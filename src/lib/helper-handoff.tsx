import { createContext, useContext, useState, type ReactNode } from "react";
export type HelperEnquiry = { service: string; message: string };
const HelperHandoffContext = createContext<{
  enquiry: HelperEnquiry | null;
  setEnquiry: (value: HelperEnquiry | null) => void;
}>({ enquiry: null, setEnquiry: () => {} });
export function HelperHandoffProvider({ children }: { children: ReactNode }) {
  const [enquiry, setEnquiry] = useState<HelperEnquiry | null>(null);
  return <HelperHandoffContext.Provider value={{ enquiry, setEnquiry }}>{children}</HelperHandoffContext.Provider>;
}
export function useHelperHandoff() { return useContext(HelperHandoffContext); }
