import { FiDownload, FiExternalLink, FiFileText } from "react-icons/fi";
import {
  getApplicationDocumentUrls,
  normalizeApplicationDocument,
} from "@/lib/eventHelpers";
import { linkAccent } from "@/lib/uiClassNames";
import { BTN_DASHBOARD_CANCEL_CLASS } from "@/lib/uiTokens";
import IconGlyph from "@/components/ui/IconGlyph";

const linkClass = `${linkAccent} inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-primary/30 bg-gray-900/60 px-4 py-2.5 text-sm font-medium transition hover:border-primary/50 hover:bg-gray-900`.trim();

export default function EventApplicationDocument({
  applicationDocument,
  className = "",
}) {
  const document = normalizeApplicationDocument(applicationDocument);
  if (!document) return null;

  const { openUrl, downloadUrl } = getApplicationDocumentUrls(
    document.url,
    document.filename,
  );

  return (
    <div
      className={`rounded-xl border border-primary/25 bg-primary/5 p-4 sm:p-5 ${className}`.trim()}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10">
            <IconGlyph icon={FiFileText} iconClassName="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white">
              Application information
            </p>
            <p className="text-muted mt-1 text-sm">
              Review this document before you register.
            </p>
            <p
              className="mt-2 truncate text-sm text-gray-200"
              title={document.filename}
            >
              {document.filename}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
          <a
            href={openUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            <FiExternalLink className="h-4 w-4" aria-hidden />
            Open in tab
          </a>
          <a
            href={downloadUrl}
            download={document.filename}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BTN_DASHBOARD_CANCEL_CLASS} inline-flex !flex-none items-center justify-center gap-2 !border-primary/30 !px-4 !py-2.5 text-sm`.trim()}
          >
            <FiDownload className="h-4 w-4" aria-hidden />
            Download
          </a>
        </div>
      </div>
    </div>
  );
}