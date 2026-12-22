import { describe, expect, it, beforeEach, afterEach } from "vitest";
import cloudinary from "./cloudinary";
import {
  cloudinaryPrivateDownloadPublicId,
  getStaffCloudinaryFileApiUrl,
  isPublicIdUnderAllowedPrefixes,
  parseCloudinaryDeliveryUrl,
} from "./cloudinaryDelivery";
import { getCloudinaryPrivateDownloadUrl } from "./cloudinaryDelivery.server";
import { UPLOAD_FOLDERS } from "./constants";

describe("parseCloudinaryDeliveryUrl", () => {
  const originalCloud = process.env.CLOUDINARY_CLOUD_NAME;

  beforeEach(() => {
    process.env.CLOUDINARY_CLOUD_NAME = "duf0q5jjv";
  });

  afterEach(() => {
    process.env.CLOUDINARY_CLOUD_NAME = originalCloud;
  });

  it("parses image PDF delivery URLs", () => {
    const parsed = parseCloudinaryDeliveryUrl(
      "https://res.cloudinary.com/duf0q5jjv/image/upload/v1797973074/eventRegistrationAttachments/pc5fmacrvyofwv1cnbb6.pdf",
    );
    expect(parsed).toEqual({
      resourceType: "image",
      publicId: "eventRegistrationAttachments/pc5fmacrvyofwv1cnbb6",
      format: "pdf",
    });
    expect(cloudinaryPrivateDownloadPublicId(parsed)).toBe(
      "eventRegistrationAttachments/pc5fmacrvyofwv1cnbb6",
    );
  });

  it("parses raw uploads", () => {
    const parsed = parseCloudinaryDeliveryUrl(
      "https://res.cloudinary.com/duf0q5jjv/raw/upload/v123/eventApplicationDocuments/rules.pdf",
    );
    expect(parsed).toEqual({
      resourceType: "raw",
      publicId: "eventApplicationDocuments/rules",
      format: "pdf",
    });
    expect(cloudinaryPrivateDownloadPublicId(parsed)).toBe(
      "eventApplicationDocuments/rules.pdf",
    );
  });

  it("rejects other clouds", () => {
    expect(
      parseCloudinaryDeliveryUrl(
        "https://res.cloudinary.com/other/image/upload/v1/folder/file.pdf",
      ),
    ).toBeNull();
  });

  it("requires HTTPS and the delivery hostname", () => {
    expect(
      parseCloudinaryDeliveryUrl(
        "http://res.cloudinary.com/duf0q5jjv/image/upload/v1/eventRegistrationAttachments/file.pdf",
      ),
    ).toBeNull();
    expect(
      parseCloudinaryDeliveryUrl(
        "https://evil.cloudinary.com/duf0q5jjv/image/upload/v1/eventRegistrationAttachments/file.pdf",
      ),
    ).toBeNull();
  });

  it("rejects public ids outside allowed registration folders", () => {
    const url =
      "https://res.cloudinary.com/duf0q5jjv/image/upload/v1/resumes/private.pdf";
    expect(getCloudinaryPrivateDownloadUrl(url)).toBeNull();
    expect(getStaffCloudinaryFileApiUrl(url)).toBeNull();
  });

  it("validates allowed folder prefixes", () => {
    expect(
      isPublicIdUnderAllowedPrefixes("eventRegistrationAttachments/id", [
        UPLOAD_FOLDERS.EVENT_REGISTRATION_ATTACHMENTS,
      ]),
    ).toBe(true);
    expect(
      isPublicIdUnderAllowedPrefixes("resumes/id", [
        UPLOAD_FOLDERS.EVENT_REGISTRATION_ATTACHMENTS,
      ]),
    ).toBe(false);
  });
});

describe("getCloudinaryPrivateDownloadUrl", () => {
  const originalCloud = process.env.CLOUDINARY_CLOUD_NAME;
  const originalKey = process.env.CLOUDINARY_API_KEY;
  const originalSecret = process.env.CLOUDINARY_API_SECRET;

  beforeEach(() => {
    process.env.CLOUDINARY_CLOUD_NAME = "duf0q5jjv";
    process.env.CLOUDINARY_API_KEY = "test-key";
    process.env.CLOUDINARY_API_SECRET = "test-secret";
    cloudinary.config({
      cloud_name: "duf0q5jjv",
      api_key: "test-key",
      api_secret: "test-secret",
    });
  });

  afterEach(() => {
    process.env.CLOUDINARY_CLOUD_NAME = originalCloud;
    process.env.CLOUDINARY_API_KEY = originalKey;
    process.env.CLOUDINARY_API_SECRET = originalSecret;
  });

  it("builds a signed API download URL", () => {
    const url =
      "https://res.cloudinary.com/duf0q5jjv/image/upload/v1/eventRegistrationAttachments/file.pdf";
    const downloadUrl = getCloudinaryPrivateDownloadUrl(url);
    expect(downloadUrl).toContain("api.cloudinary.com");
    expect(downloadUrl).toContain("signature=");
    expect(downloadUrl).toContain("public_id=");
  });

  it("includes file extension in public_id for raw registration attachments", () => {
    const url =
      "https://res.cloudinary.com/duf0q5jjv/raw/upload/v1797973074/eventRegistrationAttachments/znzyiimouwm9km9sotr7.pdf";
    const downloadUrl = getCloudinaryPrivateDownloadUrl(url);
    expect(downloadUrl).toContain(
      "public_id=eventRegistrationAttachments%2Fznzyiimouwm9km9sotr7.pdf",
    );
  });
});