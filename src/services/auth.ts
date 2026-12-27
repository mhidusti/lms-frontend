import type { User } from "@/types";
import { storage } from "./storage";

// Mock: replace with API calls. Passwords are never stored.
export const authService = {
  async login(identifier: string, role: User["role"] = "student"): Promise<User> {
    const user: User = role === "teacher"
      ? { id: `teacher:${identifier}`, name: identifier, identifier, role }
      : { id: "demo", name: "پارسا", identifier, role };
    storage.set("user", user);
    return user;
  },
  logout() { storage.remove("user"); },
  current: () => storage.get<User>("user"),
};
