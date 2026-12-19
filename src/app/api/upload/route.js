import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";
import { FILE_TYPES, UPLOAD_FOLDERS } from "@/lib/constants";
import { validateFile } from "@/lib/frontend-helpers";

function getFileExtension(file) {
  return file.name?.toLowerCase().split(".").pop() || "";
}

function isImageUpload(file) {
  if (FILE_TYPES.IMAGE.MIME_TYPES.includes(file.type)) return true;
  const extension = getFileExtension(file);
  return extension ? FILE_TYPES.IMAGE.EXTENSIONS.includes(extension) : false;
}

export async function POST(req) {
  try {
    // Check if Cloudinary is configured
    if (
      !process.env.CLOUDINARY_CLOUD_NAME ||
      !process.env.CLOUDINARY_API_KEY ||
      !process.env.CLOUDINARY_API_SECRET
    ) {
      console.error("Cloudinary configuration missing");
      return NextResponse.json(
        { error: "File upload service not configured" },
        { status: 500 }
      );
    }

    const data = await req.formData();
    const file = data.get("file");
    const folder = data.get("folder"); // currently optional but eventually migrate to folder structure

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Validate file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File too large. Maximum size is 10MB" },
        { status: 400 }
      );
    }

    const isImage = isImageUpload(file);
    const isPdf =
      file.type === "application/pdf" || getFileExtension(file) === "pdf";

    if (!isImage && folder === UPLOAD_FOLDERS.EVENT_APPLICATION_DOCUMENTS) {
      const { valid, error } = validateFile(file, {
        allowedTypes: FILE_TYPES.EVENT_APPLICATION_DOCUMENT.MIME_TYPES,
        allowedExtensions: FILE_TYPES.EVENT_APPLICATION_DOCUMENT.EXTENSIONS,
        maxSize: FILE_TYPES.EVENT_APPLICATION_DOCUMENT.MAX_SIZE,
      });
      if (!valid) {
        return NextResponse.json({ error }, { status: 400 });
      }
    }

    // Convert the file to a buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadOptions = {
      resource_type: isImage || isPdf ? "image" : "raw",
    };

    if (isImage) {
      uploadOptions.format = "jpg";
      uploadOptions.transformation = [
        { quality: "auto:good" },
        { fetch_format: "auto" },
      ];
    } else if (!isPdf) {
      const extension = getFileExtension(file);
      if (extension) {
        uploadOptions.format = extension;
      }
    }

    if (folder) {
      uploadOptions.folder = folder;
    }

    // Upload to Cloudinary with format conversion
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(uploadOptions, (error, result) => {
          if (error) reject(error);
          resolve(result);
        })
        .end(buffer);
    });

    return NextResponse.json({
      url: result.secure_url,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
