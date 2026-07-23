import cloudinary from "./cloudinary";

function getPublicIdFromUrl(url: string): string | null {
  try {
    const parts = url.split("/");
    const fileWithExt = parts.pop()!; // filename.ext
    const fileName = fileWithExt.split(".")[0]; // remove extension

    const uploadIndex = parts.indexOf("upload");
    let pathParts = parts.slice(uploadIndex + 1);

    // ❌ remove version numbers like v1758541327
    pathParts = pathParts.filter((p) => !/^v[0-9]+$/.test(p));

    const publicId = [...pathParts, fileName].join("/");
    return publicId;
  } catch (err) {
    console.error("Error extracting public_id:", err);
    return null;
  }
}

function getResourceType(url: string): "image" | "video" {
  return url.includes("/video/") ? "video" : "image";
}

export async function deleteFromCloudinary(url: string) {
  const publicId = getPublicIdFromUrl(url);
  if (!publicId) throw new Error("Invalid Cloudinary URL");

  const resourceType = getResourceType(url);

  try {
    const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType,
    });
    return result;
  } catch (error) {
    console.error("Cloudinary delete failed:", error);
    throw error;
  }
}
