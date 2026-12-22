import { getApplicationDocumentUrls } from "@/lib/eventHelpers";
import { getStaffCloudinaryFileApiUrl } from "@/lib/cloudinaryDelivery";

/** URLs for optional file answers on the event registrations admin page. */
export function getRegistrationAttachmentUrls(url, filename) {
  const openUrl = getStaffCloudinaryFileApiUrl(url);
  if (openUrl) {
    return {
      openUrl,
      downloadUrl: getStaffCloudinaryFileApiUrl(url, { attachment: true }),
    };
  }
  return getApplicationDocumentUrls(url, filename);
}