"use client";

import IconGlyph from "@/components/ui/IconGlyph";
import { FiCheck, FiFile, FiFileText, FiImage, FiRefreshCw, FiX } from "react-icons/fi";

function getFileMeta(filename = "") {
  const ext = filename.split(".").pop()?.toLowerCase() || "";

  if (["jpg", "jpeg", "png", "webp", "gif"].includes(ext)) {
    return { kind: "image", label: "Image", ext: ext.toUpperCase(), Icon: FiImage };
  }
  if (ext === "pdf") {
    return { kind: "pdf", label: "PDF document", ext: "PDF", Icon: FiFileText };
  }
  if (["doc", "docx"].includes(ext)) {
    return { kind: "doc", label: "Word document", ext: ext.toUpperCase(), Icon: FiFileText };
  }
  return {
    kind: "file",
    label: "Attachment",
    ext: ext ? ext.toUpperCase() : "FILE",
    Icon: FiFile,
  };
}

/**
 * Success state for an uploaded file (registration attachments, etc.).
 */
export default function UploadedFileCard({
  filename,
  url,
  onRemove,
  replaceInputId,
  className = "",
}) {
  const { kind, label, ext, Icon } = getFileMeta(filename);
  const isImage = kind === "image";

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/[0.08] via-gray-900/60 to-gray-900/90 p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] ${className}`.trim()}
    >
      <div
        className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-emerald-400/10 blur-2xl"
        aria-hidden
      />

      <div className="relative flex items-center gap-4">
        {isImage ? (
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-black/20 shadow-inner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={url}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 shadow-inner">
            <IconGlyph icon={Icon} iconClassName="h-6 w-6" />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-200">
            <FiCheck className="h-3.5 w-3.5" aria-hidden />
            Ready to submit
          </span>
          <p className="truncate text-sm font-medium text-white" title={filename}>
            {filename}
          </p>
          <p className="text-muted mt-0.5 text-xs">
            {label}
            <span className="mx-1.5 text-white/20" aria-hidden>
              ·
            </span>
            {ext}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {replaceInputId ? (
            <label
              htmlFor={replaceInputId}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-gray-600/60 bg-gray-800/60 px-2.5 py-2 text-xs font-medium text-gray-200 transition hover:border-primary/40 hover:bg-gray-800 hover:text-white"
            >
              <FiRefreshCw className="h-3.5 w-3.5" aria-hidden />
              <span className="sr-only sm:not-sr-only">Replace</span>
            </label>
          ) : null}
          <button
            type="button"
            onClick={onRemove}
            className="inline-flex items-center justify-center rounded-lg border border-red-500/20 bg-red-500/10 p-2 text-red-300 transition hover:border-red-500/40 hover:bg-red-500/20 hover:text-red-200"
            aria-label="Remove file"
          >
            <FiX className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}