import { afterEach, describe, expect, it, vi } from "vitest";
import { createLead } from "./api";
import { sendLeadToOwner } from "./formSubmitOwner";
import { getApiBaseUrl } from "./siteRuntime";

vi.mock("./siteRuntime", () => ({
  getApiBaseUrl: vi.fn(),
  isBackendEnabled: vi.fn(),
}));
vi.mock("./formSubmitOwner", () => ({
  sendLeadToOwner: vi.fn(),
  sendJobApplicationToOwner: vi.fn(),
}));

const inquiry = {
  name: "Sample Visitor",
  email: "visitor@example.test",
  serviceNeeded: "Website Development",
  message: "A sample project inquiry.",
};

describe("createLead delivery", () => {
  afterEach(() => {
    vi.resetAllMocks();
    vi.unstubAllGlobals();
  });

  it("rejects while offline and confirms only after a successful retry", async () => {
    vi.mocked(getApiBaseUrl).mockReturnValue("https://api.example.test");
    const fetchLead = vi.fn()
      .mockRejectedValueOnce(new TypeError("Failed to fetch"))
      .mockResolvedValueOnce(Response.json({ ok: true }, { status: 201 }));
    vi.stubGlobal("fetch", fetchLead);

    await expect(createLead(inquiry)).rejects.toThrow(/please try again/i);
    await expect(createLead(inquiry)).resolves.toEqual({ ok: true });
    expect(fetchLead).toHaveBeenCalledTimes(2);
  });

  it("requires a successful delivery when the backend is disabled", async () => {
    vi.mocked(getApiBaseUrl).mockReturnValue(null);
    vi.mocked(sendLeadToOwner).mockRejectedValueOnce(new Error("Unavailable")).mockResolvedValueOnce(undefined);

    await expect(createLead(inquiry)).rejects.toThrow(/please try again/i);
    await expect(createLead(inquiry)).resolves.toEqual({ ok: true, via: "email" });
  });
});
