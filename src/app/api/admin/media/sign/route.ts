import { NextResponse } from "next/server";
import { getPortfolioAdminSession } from "@/lib/admin-auth";
import { MAX_IMAGE_BYTES, MAX_RESUME_BYTES, PORTFOLIO_MEDIA_BUCKET } from "@/lib/media";
import { isSameOriginRequest } from "@/lib/request-security";

const extensions: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
  "application/pdf": "pdf",
};

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const session = await getPortfolioAdminSession();
  if (!session) return NextResponse.json({ error: "Not authorized." }, { status: 401 });

  try {
    const raw = await request.text();
    if (raw.length > 5_000) return NextResponse.json({ error: "Invalid upload request." }, { status: 413 });

    const input = JSON.parse(raw) as { kind?: unknown; contentType?: unknown; size?: unknown };
    if ((input.kind !== "image" && input.kind !== "resume") || typeof input.contentType !== "string" || typeof input.size !== "number" || !Number.isInteger(input.size)) {
      return NextResponse.json({ error: "Choose a supported image or résumé PDF." }, { status: 400 });
    }

    const extension = extensions[input.contentType];
    const isImage = input.kind === "image" && input.contentType.startsWith("image/") && input.contentType !== "application/pdf" && input.size > 0 && input.size <= MAX_IMAGE_BYTES;
    const isResume = input.kind === "resume" && input.contentType === "application/pdf" && input.size > 0 && input.size <= MAX_RESUME_BYTES;
    if (!extension || (!isImage && !isResume)) {
      return NextResponse.json({ error: "This file type or size is not allowed." }, { status: 400 });
    }

    const folder = input.kind === "resume" ? "resume" : "images";
    const path = `${folder}/${crypto.randomUUID()}.${extension}`;
    const { data, error } = await session.supabase.storage
      .from(PORTFOLIO_MEDIA_BUCKET)
      .createSignedUploadUrl(path, { upsert: false });
    if (error || !data?.token) {
      return NextResponse.json({ error: "Could not prepare the upload. Please try again." }, { status: 500 });
    }

    const publicUrl = session.supabase.storage.from(PORTFOLIO_MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;
    return NextResponse.json({ path, token: data.token, publicUrl });
  } catch {
    return NextResponse.json({ error: "Could not prepare the upload. Please try again." }, { status: 400 });
  }
}
