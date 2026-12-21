"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUp, Plus, Trash2, Upload } from "lucide-react";
import type { ChangeEvent, ReactNode } from "react";
import type { ProjectLink } from "@/types/portfolio";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { getUploadKind, PORTFOLIO_MEDIA_BUCKET } from "@/lib/media";

const controlClass = "mt-2 min-h-11 w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-surface)] px-3.5 py-2.5 text-sm text-[var(--admin-ink)] outline-none transition placeholder:text-[var(--admin-muted)] focus:border-[var(--admin-accent)] focus:ring-2 focus:ring-[var(--admin-accent)]/15";

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block text-xs font-bold text-[var(--admin-ink)]">
      {label}
      {children}
      {hint && <span className="mt-1.5 block text-[11px] font-medium leading-5 text-[var(--admin-muted)]">{hint}</span>}
    </label>
  );
}

export function TextInput({
  value,
  onChange,
  placeholder,
  type = "text",
  maxLength = 500,
  className = "",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  maxLength?: number;
  className?: string;
}) {
  return <input type={type} maxLength={maxLength} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className={`${controlClass} ${className}`} />;
}

export function TextArea({
  value,
  onChange,
  placeholder,
  rows = 4,
  maxLength = 4_000,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  maxLength?: number;
}) {
  return <textarea rows={rows} maxLength={maxLength} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className={`${controlClass} min-h-0 resize-y leading-6`} />;
}

export function TextListEditor({
  label,
  items,
  onChange,
  placeholder = "Add an item",
  singular = "item",
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
  singular?: string;
}) {
  function move(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  }

  return (
    <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-surface-soft)] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xs font-extrabold text-[var(--admin-ink)]">{label}</h3>
        <button type="button" onClick={() => onChange([...items, ""])} className="inline-flex items-center gap-1.5 rounded-full border border-[var(--admin-border)] bg-[var(--admin-surface)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--admin-accent-strong)] transition-colors hover:bg-[var(--admin-accent-soft)]"><Plus size={13} aria-hidden="true" />Add {singular}</button>
      </div>
      <div className="mt-3 grid gap-2">
        {items.length === 0 && <p className="text-xs text-[var(--admin-muted)]">Nothing added yet.</p>}
        {items.map((item, index) => (
          <div key={index} className="flex items-center gap-1.5">
            <input aria-label={`${label}, ${singular} ${index + 1}`} value={item} onChange={(event) => onChange(items.map((current, currentIndex) => currentIndex === index ? event.target.value : current))} placeholder={placeholder} maxLength={2_000} className="min-h-10 min-w-0 flex-1 rounded-lg border border-[var(--admin-border)] bg-[var(--admin-surface)] px-3 text-sm text-[var(--admin-ink)] outline-none focus:border-[var(--admin-accent)]" />
            <button type="button" aria-label={`Move ${singular} up`} disabled={index === 0} onClick={() => move(index, -1)} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[var(--admin-border)] text-[var(--admin-muted)] hover:bg-[var(--admin-surface)] disabled:opacity-30"><ArrowUp size={14} aria-hidden="true" /></button>
            <button type="button" aria-label={`Move ${singular} down`} disabled={index === items.length - 1} onClick={() => move(index, 1)} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[var(--admin-border)] text-[var(--admin-muted)] hover:bg-[var(--admin-surface)] disabled:opacity-30"><ArrowDown size={14} aria-hidden="true" /></button>
            <button type="button" aria-label={`Remove ${singular}`} onClick={() => onChange(items.filter((_, currentIndex) => currentIndex !== index))} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[var(--admin-border)] text-[var(--admin-danger)] hover:bg-rose-50"><Trash2 size={14} aria-hidden="true" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LinkListEditor({
  label,
  links,
  onChange,
}: {
  label: string;
  links: ProjectLink[];
  onChange: (links: ProjectLink[]) => void;
}) {
  const patch = (index: number, next: Partial<ProjectLink>) => onChange(links.map((link, currentIndex) => currentIndex === index ? { ...link, ...next } : link));
  return (
    <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-surface-soft)] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xs font-extrabold text-[var(--admin-ink)]">{label}</h3>
        <button type="button" onClick={() => onChange([...links, { label: "", url: "" }])} className="inline-flex items-center gap-1.5 rounded-full border border-[var(--admin-border)] bg-[var(--admin-surface)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--admin-accent-strong)] transition-colors hover:bg-[var(--admin-accent-soft)]"><Plus size={13} aria-hidden="true" />Add link</button>
      </div>
      <div className="mt-3 grid gap-3">
        {links.length === 0 && <p className="text-xs text-[var(--admin-muted)]">No links yet.</p>}
        {links.map((link, index) => (
          <div key={index} className="grid gap-2 rounded-xl border border-[var(--admin-border)] bg-[var(--admin-surface)] p-3 sm:grid-cols-[0.7fr_1.3fr_auto] sm:items-end">
            <Field label={`Link label ${index + 1}`}><TextInput value={link.label} onChange={(value) => patch(index, { label: value })} placeholder="GitHub" maxLength={120} /></Field>
            <Field label="URL"><TextInput value={link.url} onChange={(value) => patch(index, { url: value })} placeholder="https://…" maxLength={2_000} /></Field>
            <button type="button" aria-label="Remove link" onClick={() => onChange(links.filter((_, currentIndex) => currentIndex !== index))} className="grid h-10 w-10 place-items-center rounded-lg border border-[var(--admin-border)] text-[var(--admin-danger)] hover:bg-rose-50"><Trash2 size={15} aria-hidden="true" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MediaField({
  label,
  value,
  onChange,
  kind,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  kind: "image" | "resume";
  hint?: string;
}) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMessage("");
    setError(false);
    try {
      const detectedKind = getUploadKind(file);
      if (!detectedKind) throw new Error("Upload a JPG, PNG, WebP, AVIF, or GIF up to 8 MB, or a résumé PDF up to 20 MB.");
      if (detectedKind !== kind) throw new Error(kind === "image" ? "Choose an image file for this field." : "Choose a PDF résumé for this field.");
      const signResponse = await fetch("/api/admin/media/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: detectedKind, contentType: file.type, size: file.size }),
      });
      const signed = await signResponse.json().catch(() => ({})) as { path?: string; token?: string; publicUrl?: string; error?: string };
      if (!signResponse.ok || !signed.path || !signed.token || !signed.publicUrl) {
        throw new Error(signed.error || "Could not prepare this upload.");
      }

      const supabase = createSupabaseBrowserClient();
      const { error: uploadError } = await supabase.storage.from(PORTFOLIO_MEDIA_BUCKET).uploadToSignedUrl(
        signed.path,
        signed.token,
        file,
        { contentType: file.type, cacheControl: "31536000", upsert: false },
      );
      if (uploadError) throw uploadError;
      onChange(signed.publicUrl);
      setMessage("Uploaded. Save the draft to keep this URL in the content.");
    } catch (uploadError) {
      setError(true);
      setMessage(uploadError instanceof Error ? uploadError.message : "Could not upload this file.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-2">
      <label htmlFor={`${id}-url`} className="block text-xs font-bold text-[var(--admin-ink)]">{label}</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input id={`${id}-url`} value={value} onChange={(event) => onChange(event.target.value)} placeholder={kind === "resume" ? "Paste a PDF URL or upload a file" : "Paste an image URL or upload a file"} className={`${controlClass} mt-0 min-w-0 flex-1`} />
        <input ref={inputRef} type="file" accept={kind === "resume" ? "application/pdf,.pdf" : "image/jpeg,image/png,image/webp,image/avif,image/gif"} onChange={upload} className="sr-only" aria-label={`Upload ${label.toLowerCase()}`} />
        <button type="button" disabled={uploading} onClick={() => inputRef.current?.click()} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-[var(--admin-border)] bg-[var(--admin-surface)] px-4 text-xs font-bold text-[var(--admin-accent-strong)] transition-colors hover:bg-[var(--admin-accent-soft)] disabled:opacity-50"><Upload size={15} aria-hidden="true" />{uploading ? "Uploading…" : "Upload file"}</button>
      </div>
      {hint && <p className="text-[11px] leading-5 text-[var(--admin-muted)]">{hint}</p>}
      {message && <p role={error ? "alert" : "status"} className={`text-[11px] leading-5 ${error ? "text-rose-700" : "text-emerald-700"}`}>{message}</p>}
      {kind === "image" && value.startsWith("https://") && (
        <div className="relative mt-2 h-36 overflow-hidden rounded-xl border border-[var(--admin-border)] bg-[var(--admin-surface-hover)]">
          <Image src={value} alt="Uploaded media preview" fill unoptimized sizes="480px" className="object-contain" />
        </div>
      )}
    </div>
  );
}
