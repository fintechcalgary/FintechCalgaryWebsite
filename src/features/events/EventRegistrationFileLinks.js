import { FiDownload } from "react-icons/fi";
import { getRegistrationAttachmentUrls } from "@/lib/registrationAttachmentUrls";

export default function EventRegistrationFileLinks({ url, filename }) {
  const { openUrl, downloadUrl } = getRegistrationAttachmentUrls(url, filename);

  return (
    <span className="flex flex-wrap items-center gap-3">
      <a
        href={openUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary hover:underline"
      >
        {filename}
      </a>
      <a
        href={downloadUrl}
        download={filename}
        target="_blank"
        rel="noopener noreferrer"
        className="text-muted hover:text-primary inline-flex items-center gap-1 text-sm"
      >
        <FiDownload className="h-3.5 w-3.5" />
        Download
      </a>
    </span>
  );
}