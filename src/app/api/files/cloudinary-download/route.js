import { apiResponse, requirePermission, withErrorHandler } from "@/lib/api-helpers";
import { getCloudinaryPrivateDownloadUrl } from "@/lib/cloudinaryDelivery.server";
import { PERMISSIONS } from "@/lib/permissions";

export const dynamic = "force-dynamic";

export const GET = withErrorHandler(async (req) => {
  const { error } = await requirePermission(PERMISSIONS.EVENTS);
  if (error) return error;

  const { searchParams } = new URL(req.url);
  const url = searchParams.get("url");
  const attachment = searchParams.get("attachment") === "1";

  if (!url) {
    return apiResponse.badRequest("url is required");
  }

  if (
    !process.env.CLOUDINARY_CLOUD_NAME ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET
  ) {
    return apiResponse.error("File delivery is not configured", 503);
  }

  const downloadUrl = getCloudinaryPrivateDownloadUrl(url, { attachment });
  if (!downloadUrl) {
    return apiResponse.badRequest("Invalid or unsupported file URL");
  }

  return Response.redirect(downloadUrl, 307);
});