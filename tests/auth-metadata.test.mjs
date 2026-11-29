import assert from "node:assert/strict";
import test from "node:test";

test("login is the custom authentication page", async () => {
  const { authConfig } = await import("../auth.config.ts");
  assert.deepEqual(authConfig.pages, { signIn: "/login" });
});

test("meeting creation is protected", async () => {
  const { isProtectedMeetingPath } = await import("../auth.config.ts");
  assert.equal(isProtectedMeetingPath("/meetings/new"), true);
});

test("meeting edit routes are protected", async () => {
  const { isProtectedMeetingPath } = await import("../auth.config.ts");
  assert.equal(isProtectedMeetingPath("/meetings/42/edit"), true);
});

test("public meeting routes remain accessible", async () => {
  const { isProtectedMeetingPath } = await import("../auth.config.ts");
  assert.equal(isProtectedMeetingPath("/meetings"), false);
  assert.equal(isProtectedMeetingPath("/meetings/42"), false);
});

test("admin credentials reject invalid passwords", async () => {
  const { verifyAdminCredentials } = await import("../lib/admin-auth.ts");
  assert.equal(
    await verifyAdminCredentials({
      email: "week5-admin@example.test",
      password: "Wrong-Password!",
    }),
    false,
  );
});
