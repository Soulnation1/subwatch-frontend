import { api } from "@/lib/api";
import type { ImagePickerAsset } from "expo-image-picker";
import { Platform } from "react-native";

export type Profile = {
  id: string;
  fullName: string;
  email: string;
  profilePicture: string | null;
};

export const MAX_PICTURE_BYTES = 5 * 1024 * 1024;

const EXTENSION_BY_MIME: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

const MIME_BY_EXTENSION: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

const extensionOf = (value?: string | null) => {
  const match = value?.split(/[?#]/)[0].match(/\.([a-z0-9]+)$/i);
  return match ? match[1].toLowerCase() : undefined;
};

// Returns a supported mime type for the asset, or null when it is not JPEG/PNG/WebP.
export function resolveMimeType(asset: ImagePickerAsset) {
  const declared = (asset.mimeType ?? asset.file?.type)?.toLowerCase().replace("image/jpg", "image/jpeg");
  if (declared) return EXTENSION_BY_MIME[declared] ? declared : null;
  return MIME_BY_EXTENSION[extensionOf(asset.fileName) ?? extensionOf(asset.uri) ?? ""] ?? null;
}

// Returns an error message when the picked asset can't be uploaded.
export function validateProfilePicture(asset: ImagePickerAsset) {
  if (!resolveMimeType(asset)) return "Please choose a JPEG, PNG or WebP image.";
  const size = asset.fileSize ?? asset.file?.size;
  if (size !== undefined && size >= MAX_PICTURE_BYTES) return "Image must be smaller than 5MB.";
  return null;
}

async function buildForm(asset: ImagePickerAsset) {
  const type = resolveMimeType(asset) ?? "image/jpeg";
  const base = (asset.fileName ?? "profile").replace(/\.[^./\\]+$/, "") || "profile";
  const name = `${base}.${EXTENSION_BY_MIME[type]}`;
  const form = new FormData();

  if (Platform.OS === "web") {
    const source = asset.file ?? (await (await fetch(asset.uri)).blob());
    form.append("profilePicture", new Blob([source], { type }), name);
  } else {
    form.append("profilePicture", { uri: asset.uri, name, type } as unknown as Blob);
  }

  return form;
}

export const getProfile = () => api<Profile>("/api/profile");

export const uploadProfilePicture = async (asset: ImagePickerAsset) =>
  api<Profile>("/api/profile/picture", { method: "POST", body: await buildForm(asset) });

export const removeProfilePicture = () =>
  api<Profile>("/api/profile/picture", { method: "DELETE" });
