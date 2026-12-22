import { describe, expect, it, beforeEach, afterEach } from "vitest";
import { getRegistrationAttachmentUrls } from "./registrationAttachmentUrls";

describe("getRegistrationAttachmentUrls", () => {
  const originalCloud = process.env.CLOUDINARY_CLOUD_NAME;

  beforeEach(() => {
    process.env.CLOUDINARY_CLOUD_NAME = "demo";
  });

  afterEach(() => {
    process.env.CLOUDINARY_CLOUD_NAME = originalCloud;
  });

  it("routes Cloudinary registration files through the staff download API", () => {
    expect(
      getRegistrationAttachmentUrls(
        "https://res.cloudinary.com/demo/image/upload/v1/eventRegistrationAttachments/cv.pdf",
        "cv.pdf",
      ).openUrl,
    ).toBe(
      "/api/files/cloudinary-download?url=https%3A%2F%2Fres.cloudinary.com%2Fdemo%2Fimage%2Fupload%2Fv1%2FeventRegistrationAttachments%2Fcv.pdf",
    );
  });

  it("falls back to public document URLs for non-Cloudinary files", () => {
    expect(
      getRegistrationAttachmentUrls("https://example.com/resume.pdf", "resume.pdf")
        .openUrl,
    ).toBe("https://example.com/resume.pdf");
  });
});