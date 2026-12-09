import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { inquirySchema } from "@/lib/inquiry";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map<string, number[]>();

function clientIp(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > 16 * 1024) {
    return Response.json({ ok: false, code: "validation" }, { status: 400 });
  }
  const ip = clientIp(request);
  if (limited(ip)) {
    return Response.json({ ok: false, code: "rate_limited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, code: "validation" }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, code: "validation" }, { status: 400 });
  }

  const dir = path.join(process.cwd(), "data");
  await mkdir(dir, { recursive: true });
  // 联系方式只写入 gitignore 的 jsonl，控制台不打印电话和邮箱。
  const record = {
    at: new Date().toISOString(),
    locale: parsed.data.locale,
    name: parsed.data.name,
    company: parsed.data.company,
    phone: parsed.data.phone,
    email: parsed.data.email,
    seriesId: parsed.data.seriesId ?? null,
    message: parsed.data.message,
  };
  await appendFile(path.join(dir, "inquiries.jsonl"), `${JSON.stringify(record)}\n`, "utf8");
  console.info("inquiry stored", { locale: parsed.data.locale, hasSmtp: Boolean(process.env.SMTP_HOST) });

  return Response.json({ ok: true });
}
