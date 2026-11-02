import { describe, expect, it } from "vitest";
import { classifyLink } from "@/lib/analytics";

describe("classifyLink", () => {
  it("plain mailto is an email click", () => {
    expect(classifyLink("mailto:najninkamalrimi@gmail.com")?.event).toBe("email_click");
  });
  it("mailto with a subject is an enquiry click", () => {
    expect(classifyLink("mailto:a@b.com?subject=Request")?.event).toBe("enquiry_click");
  });
  it("WhatsApp links are whatsapp clicks", () => {
    expect(classifyLink("https://wa.me/8801000000000")?.event).toBe("whatsapp_click");
  });
  it("TabEdge pay links are checkout clicks, not purchases", () => {
    const hit = classifyLink("https://www.tabedge.com/pay/JU7jE4Ao1EwTxaoUhPDY");
    expect(hit?.event).toBe("begin_checkout_click");
    expect(hit?.event).not.toBe("purchase");
  });
  it("never puts the email address in event params", () => {
    const hit = classifyLink("mailto:client@example.com");
    expect(JSON.stringify(hit)).not.toContain("client@example.com");
  });
  it("ordinary links are not tracked", () => {
    expect(classifyLink("/shop")).toBeNull();
  });
});
