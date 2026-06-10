import type { Config } from "@imgly/background-removal";

/**
 * Pre-fetches the background removal model in the background.
 * This should be called early (e.g., on the homepage) to improve UX.
 */
export async function prefetchRemoveBgModel() {
  try {
    // Dynamic import to ensure this only runs on the client and 
    // to avoid potential issues with Turbopack/Next.js bundling
    const { preload } = await import("@imgly/background-removal");
    
    const config: Config = {
      model: 'isnet_quint8',
      // Correct official CDN path for @imgly/background-removal-data
      publicPath: 'https://staticimgly.com/@imgly/background-removal-data/1.7.0/dist/',
    };

    // We use 'isnet_quint8' which is equivalent to 'small' model
    await preload(config);
    console.log("Sistem pengolah gambar siap digunakan");
  } catch (error) {
    // Fail silently as this is just an optimization
    console.warn("Gagal menyiapkan pengolah gambar di latar belakang (hanya optimasi):", error);
  }
}
