export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 128);
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 128);

  return "unknown";
}

export function jsonError(message: string, status: number, extra?: object) {
  return Response.json({ message, ...extra }, { status });
}

export function utf8ByteLength(value: string): number {
  return new TextEncoder().encode(value).length;
}
