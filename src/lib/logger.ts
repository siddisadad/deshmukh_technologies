type LogFields = Record<string, string | number | boolean | null | undefined>;

function serialize(fields?: LogFields): string {
  if (!fields) return "";
  const safe = Object.fromEntries(
    Object.entries(fields).filter(([, value]) => value !== undefined),
  );
  return Object.keys(safe).length ? ` ${JSON.stringify(safe)}` : "";
}

export const logger = {
  info(message: string, fields?: LogFields) {
    console.info(`[info] ${message}${serialize(fields)}`);
  },
  warn(message: string, fields?: LogFields) {
    console.warn(`[warn] ${message}${serialize(fields)}`);
  },
  error(message: string, fields?: LogFields) {
    console.error(`[error] ${message}${serialize(fields)}`);
  },
};
