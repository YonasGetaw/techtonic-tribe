"use server";

import { cookies } from "next/headers";

const ADMIN_CREDENTIALS = {
  usernames: ["yonasgetaw3304@gmail.com", "0954447749"],
  password: "40191437Yonas"
};

export async function loginAdmin(username: string, password: string) {
  if (ADMIN_CREDENTIALS.usernames.includes(username) && password === ADMIN_CREDENTIALS.password) {
    const cookieStore = await cookies();
    cookieStore.set("admin_session", "authenticated", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7 // 1 week
    });
    return { success: true };
  }
  return { success: false, error: "Invalid credentials" };
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");
}
