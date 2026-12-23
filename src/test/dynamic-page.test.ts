import { describe, expect, it } from "vitest";
import { resolveDynamicPage } from "@/lib/dynamic-page";

describe("legacy service URLs", () => {
  it("resolves an original service page", () => {
    const page = resolveDynamicPage("electrical-panel-upgrade-tucson-az");
    expect(page).toMatchObject({ kind: "service", service: { slug: "electrical-panel-upgrade-tucson-az" } });
  });

  it("resolves both original location-page prefixes", () => {
    expect(resolveDynamicPage("electrician-oro-valley-az")).toMatchObject({ kind: "location", type: "electrician", area: { name: "Oro Valley" } });
    expect(resolveDynamicPage("electrical-services-marana-az")).toMatchObject({ kind: "location", type: "services", area: { name: "Marana" } });
  });

  it("rejects an unknown slug", () => {
    expect(resolveDynamicPage("not-a-real-page")).toBeNull();
  });
});
