import { afterEach, describe, expect, it, vi } from "vitest";
import { ChatRequestError, sendChatMessage } from "./chatApi";

vi.mock("./siteRuntime", () => ({
  getApiBaseUrl: () => "http://api.test",
}));

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("sendChatMessage", () => {
  it("aborts a request that exceeds the timeout", async () => {
    vi.useFakeTimers();
    vi.stubGlobal(
      "fetch",
      vi.fn((_url: string, init: RequestInit) => {
        return new Promise((_resolve, reject) => {
          init.signal?.addEventListener("abort", () => {
            reject(new DOMException("The operation was aborted.", "AbortError"));
          });
        });
      }),
    );

    const pending = sendChatMessage("Hello", [], { timeoutMs: 25 }).then(
      () => null,
      (error: unknown) => error,
    );
    await vi.advanceTimersByTimeAsync(25);
    const error = await pending;
    expect(error).toBeInstanceOf(ChatRequestError);
    expect(error).toMatchObject({ kind: "timeout" });
    expect((error as ChatRequestError).message).not.toMatch(/api\.test|stack/i);
  });

  it("turns an HTTP failure into a safe error and honours caller cancellation", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => ({ ok: false, json: async () => ({ error: "secret database failure" }) })));
    await expect(sendChatMessage("Hello")).rejects.toMatchObject({ kind: "http" });

    const controller = new AbortController();
    controller.abort();
    await expect(sendChatMessage("Hello", [], { signal: controller.signal })).rejects.toMatchObject({ kind: "aborted" });
  });
});
