export type ServerActionResponse<T> =
  | { success: true; data: T; error?: never }
  | { success: false; data?: never; error: string };