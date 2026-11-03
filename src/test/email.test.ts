import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  emailFromAddress,
  isEmailConfigured,
  sendEmail,
} from "@/lib/email";

const basePayload = {
  from: "Naznin Kamal <inquiries@nazninkamal.com>",
  to: ["client@example.com"],
  subject: "New inquiry",
  html: "<p>hello</p>",
};

describe("sendEmail", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    process.env["LOVABLE_API_KEY"] = "lov-test-key";
    process.env["RESEND_API_KEY"] = "re_test_key";
    process.env["RESEND_FROM_EMAIL"] = "";
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    vi.unstubAllGlobals();
  });

  it("posts through the Resend connector gateway with both auth headers", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue(
        new Response(JSON.stringify({ id: "em_1" }), { status: 200 }),
      );
    vi.stubGlobal("fetch", fetchMock);

    await sendEmail(basePayload);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const call = fetchMock.mock.calls[0] as [
      string,
      { headers: Record<string, string>; body: string },
    ];
    const [url, init] = call;
    expect(url).toBe("https://connector-gateway.lovable.dev/resend/emails");
    expect(init.headers["Authorization"]).toBe("Bearer lov-test-key");
    expect(init.headers["X-Connection-Api-Key"]).toBe("re_test_key");
    expect(JSON.parse(init.body).to).toEqual(["client@example.com"]);
  });

  it("surfaces the provider status and body when the gateway rejects", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue(
          new Response("domain not verified", { status: 403 }),
        ),
    );

    await expect(sendEmail(basePayload)).rejects.toThrow(
      /403.*domain not verified/,
    );
  });

  it("reports email as unconfigured when either key is missing", () => {
    expect(isEmailConfigured()).toBe(true);
    delete process.env["RESEND_API_KEY"];
    expect(isEmailConfigured()).toBe(false);
    process.env["RESEND_API_KEY"] = "re_test_key";
    delete process.env["LOVABLE_API_KEY"];
    expect(isEmailConfigured()).toBe(false);
  });

  it("falls back to the brand inquiry address when none is set", () => {
    delete process.env["RESEND_FROM_EMAIL"];
    expect(emailFromAddress()).toBe("Naznin Kamal <inquiries@nazninkamal.com>");
    process.env["RESEND_FROM_EMAIL"] = "hello@nazninkamal.com";
    expect(emailFromAddress()).toBe("hello@nazninkamal.com");
  });
});
