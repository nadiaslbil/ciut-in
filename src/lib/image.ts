import imageCompression from "browser-image-compression";

export async function compressImage(
  file: File, 
  onProgress?: (progress: number) => void
) {
  const options = {
    maxSizeMB: 1,
    maxWidthOrHeight: 1920,
    useWebWorker: true,
    onProgress: onProgress,
  };

  try {
    const compressedFile = await imageCompression(file, options);
    return compressedFile;
  } catch (error) {
    console.error("Image compression error:", error);
    throw error;
  }
}
