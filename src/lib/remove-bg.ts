import type { Config } from "@imgly/background-removal";

export async function removeBg(
  imageSource: string | File | URL,
  onProgress?: (step: string) => void
) {
  try {
    // Dynamic import to avoid SSR issues and improve reliability in Next.js
    const { removeBackground } = await import("@imgly/background-removal");

    const config: Config = {
      model: 'isnet_quint8',
      // Correct official CDN path for @imgly/background-removal-data
      publicPath: 'https://staticimgly.com/@imgly/background-removal-data/1.7.0/dist/',
      progress: (key: string, current: number, total: number) => {
        if (onProgress) {
          // Map the internal keys to more user-friendly messages
          const message = key.includes('compute') ? 'Processing' : 
                          key.includes('model') ? 'Loading model' : 
                          key.includes('wasm') ? 'Initializing' : key;
          onProgress(`${message}: ${Math.round((current / total) * 100)}%`);
        }
      },
      output: {
        format: "image/png",
        quality: 0.8,
      }
    };

    const blob = await removeBackground(imageSource, config);
    return blob;
  } catch (error) {
    console.error("Background removal error:", error);
    // If it fails, it might be due to WASM/CDN issues
    if (error instanceof Error && (error.message.includes('fetch') || error.message.includes('magic word'))) {
      throw new Error("Failed to load AI model. This usually happens due to network issues or CDN being unreachable. Please check your connection and try again.");
    }
    throw error;
  }
}
