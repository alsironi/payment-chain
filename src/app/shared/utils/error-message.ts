export function toUserMessage(err: unknown, fallback = 'Unexpected error'): string {
  if (!err) return fallback;
  if (typeof err === 'string') return err;
  const anyErr = err as { userMessage?: string; message?: string; error?: { message?: string } };
  return anyErr.userMessage || anyErr.error?.message || anyErr.message || fallback;
}
