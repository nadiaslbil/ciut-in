import { removeBackground, Config } from "@imgly/background-removal";

export async function removeBg(
  imageSource: string | File | URL,
  onProgress?: (step: string) => void
) {
  const config: Config = {
    model: 'small',
    progress: (key, current, total) => {
      if (onProgress) {
        onProgress(`${key}: ${Math.round((current / total) * 100)}%`);
      }
    },
    output: {
      format: "image/png",
      quality: 0.8,
    }
  };

  try {
    const blob = await removeBackground(imageSource, config);
    return blob;
  } catch (error) {
    console.error("Background removal error:", error);
    throw error;
  }
}
