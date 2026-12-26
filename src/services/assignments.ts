import { storage } from "./storage";

// Mock: the list of submitted ids. Replace with API calls later.
const KEY = "submitted-assignments";
export const assignmentService = {
  submittedIds: () => storage.get<string[]>(KEY) ?? ["a3"],
  submit(id: string) { storage.set(KEY, [...new Set([...assignmentService.submittedIds(), id])]); },
};
