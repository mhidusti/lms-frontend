export type Role = "student" | "teacher" | "admin";
export interface User { id: string; name: string; identifier: string; role: Role }
