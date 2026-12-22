import { UPLOAD_FOLDERS } from "@/lib/constants";

const CLOUDINARY_DELIVERY_HOST = "res.cloudinary.com";

/** Folders staff may fetch via signed download (event registration uploads). */
export const EVENT_STAFF_DOWNLOAD_PREFIXES = [
  UPLOAD_FOLDERS.EVENT_REGISTRATION_ATTACHMENTS,
];

const PUBLIC_ID_PATTERN = /^[\w\-./]+$/;
const FORMAT_PATTERN = /^[a-z0-9]{1,12}$/i;

function cloudNameFromEnv() {
  return process.env.CLOUDINARY_CLOUD_NAME?.trim() || "";
}

function isHttpsCloudinaryDeliveryUrl(parsed) {
  return (
    parsed.protocol === "https:" &&
    parsed.hostname.toLowerCase() === CLOUDINARY_DELIVERY_HOST
  );
}

export function isPublicIdUnderAllowedPrefixes(publicId, prefixes) {
  return prefixes.some(
    (prefix) => publicId === prefix || publicId.startsWith(`${prefix}/`),
  );
}

/**
 * @param {string} url
 * @param {{ strictCloud?: boolean }} [options] — Server routes should use strictCloud (default).
 * @returns {{ resourceType: string; publicId: string; format: string } | null}
 */
export function parseCloudinaryDeliveryUrl(url, { strictCloud = true } = {}) {
  if (typeof url !== "string" || !url.trim()) return null;

  const expectedCloud = strictCloud ? cloudNameFromEnv() : "";
  if (strictCloud && !expectedCloud) return null;

  let parsed;
  try {
    parsed = new URL(url.trim());
  } catch {
    return null;
  }

  if (!isHttpsCloudinaryDeliveryUrl(parsed)) return null;

  const pathMatch = parsed.pathname.match(
    /^\/([^/]+)\/(image|raw|video)\/upload\/(.+)$/,
  );
  if (!pathMatch) return null;

  const [, cloudName, resourceType, afterUpload] = pathMatch;
  if (expectedCloud && cloudName !== expectedCloud) return null;

  const versionMatch = afterUpload.match(/v\d+\/(.+)$/);
  if (!versionMatch) return null;

  const publicIdWithFormat = versionMatch[1];
  const lastDot = publicIdWithFormat.lastIndexOf(".");
  if (lastDot <= 0) return null;

  const publicId = publicIdWithFormat.slice(0, lastDot);
  const format = publicIdWithFormat.slice(lastDot + 1);

  if (!PUBLIC_ID_PATTERN.test(publicId) || !FORMAT_PATTERN.test(format)) {
    return null;
  }

  return { resourceType, publicId, format };
}

/**
 * public_id for Cloudinary's private_download_url API.
 * Raw assets keep the extension on public_id; image/video do not.
 */
export function cloudinaryPrivateDownloadPublicId(parsed) {
  if (parsed.resourceType === "raw") {
    return `${parsed.publicId}.${parsed.format}`;
  }
  return parsed.publicId;
}

/** Client-safe link to the authenticated staff download API. */
export function getStaffCloudinaryFileApiUrl(url, { attachment = false } = {}) {
  const parsed = parseCloudinaryDeliveryUrl(url, { strictCloud: false });
  if (!parsed) return null;
  if (!isPublicIdUnderAllowedPrefixes(parsed.publicId, EVENT_STAFF_DOWNLOAD_PREFIXES)) {
    return null;
  }
  const params = new URLSearchParams({ url: url.trim() });
  if (attachment) params.set("attachment", "1");
  return `/api/files/cloudinary-download?${params.toString()}`;
}