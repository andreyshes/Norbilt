// Client-side image compression for lead form photo uploads.
// Runs only in the browser — never import this into server code.

const MAX_DIMENSION = 1600;
const JPEG_QUALITY = 0.8;

export class UnsupportedImageError extends Error {}

/**
 * Resizes an image file to fit within MAX_DIMENSION on its long side and
 * re-encodes it as JPEG at JPEG_QUALITY. Returns a new File.
 *
 * HEIC/HEIF files can't be decoded by <img>/canvas in most browsers, so we
 * detect them up front and throw a friendly, typed error instead of
 * producing a corrupt image.
 */
export async function compressImage(file: File): Promise<File> {
	const isHeic =
		/image\/hei[cf]/i.test(file.type) || /\.(heic|heif)$/i.test(file.name);
	if (isHeic) {
		throw new UnsupportedImageError(
			"HEIC photos aren't supported in this browser. Please switch your camera to 'Most Compatible' (Settings → Camera → Formats) or take a screenshot of the photo and try again.",
		);
	}

	if (!file.type.startsWith("image/")) {
		throw new UnsupportedImageError("That file isn't an image.");
	}

	const bitmap = await createImageBitmapSafe(file);
	const { width, height } = bitmap;
	const scale = Math.min(1, MAX_DIMENSION / Math.max(width, height));
	const targetW = Math.round(width * scale);
	const targetH = Math.round(height * scale);

	const canvas = document.createElement("canvas");
	canvas.width = targetW;
	canvas.height = targetH;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("Canvas not supported");
	ctx.drawImage(bitmap, 0, 0, targetW, targetH);

	const blob: Blob = await new Promise((resolve, reject) => {
		canvas.toBlob(
			(b) => (b ? resolve(b) : reject(new Error("Compression failed"))),
			"image/jpeg",
			JPEG_QUALITY,
		);
	});

	const newName = file.name.replace(/\.[^.]+$/, "") + ".jpg";
	return new File([blob], newName, { type: "image/jpeg" });
}

async function createImageBitmapSafe(file: File): Promise<ImageBitmap> {
	if (typeof createImageBitmap === "function") {
		try {
			return await createImageBitmap(file);
		} catch {
			// fall through to <img> based decode
		}
	}
	const url = URL.createObjectURL(file);
	try {
		const img = document.createElement("img");
		await new Promise<void>((resolve, reject) => {
			img.onload = () => resolve();
			img.onerror = () => reject(new Error("Could not read image"));
			img.src = url;
		});
		const canvas = document.createElement("canvas");
		canvas.width = img.naturalWidth;
		canvas.height = img.naturalHeight;
		const ctx = canvas.getContext("2d");
		ctx?.drawImage(img, 0, 0);
		return (await createImageBitmap(canvas)) as ImageBitmap;
	} finally {
		URL.revokeObjectURL(url);
	}
}
