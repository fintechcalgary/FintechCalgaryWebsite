import cloudinary from "@/lib/cloudinary";
import {
  EVENT_STAFF_DOWNLOAD_PREFIXES,
  cloudinaryPrivateDownloadPublicId,
  isPublicIdUnderAllowedPrefixes,
  parseCloudinaryDeliveryUrl,
} from "@/lib/cloudinaryDelivery";

const CLOUDINARY_API_HOST = "api.cloudinary.com";

function isSafeCloudinaryApiRedirect(url) {
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "https:" &&
      parsed.hostname.toLowerCase() === CLOUDINARY_API_HOST
    );
  } catch {
    return false;
  }
}

/**
 * Authenticated Cloudinary download URL (bypasses public PDF delivery restrictions).
 * @param {string} url
 * @param {{ attachment?: boolean; allowedPublicIdPrefixes?: string[] }} [options]
 */
export function getCloudinaryPrivateDownloadUrl(
  url,
  {
    attachment = false,
    allowedPublicIdPrefixes = EVENT_STAFF_DOWNLOAD_PREFIXES,
  } = {},
) {
  const parsed = parseCloudinaryDeliveryUrl(url);
  if (!parsed) return null;

  if (
    allowedPublicIdPrefixes?.length &&
    !isPublicIdUnderAllowedPrefixes(parsed.publicId, allowedPublicIdPrefixes)
  ) {
    return null;
  }

  if (
    !process.env.CLOUDINARY_API_KEY?.trim() ||
    !process.env.CLOUDINARY_API_SECRET?.trim()
  ) {
    return null;
  }

  const downloadUrl = cloudinary.utils.private_download_url(
    cloudinaryPrivateDownloadPublicId(parsed),
    parsed.format,
    {
      resource_type: parsed.resourceType,
      type: "upload",
      attachment: attachment ? true : undefined,
    },
  );

  return isSafeCloudinaryApiRedirect(downloadUrl) ? downloadUrl : null;
}