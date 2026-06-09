import { preload } from "@imgly/background-removal";

/**
 * Pre-fetches the background removal model in the background.
 * This should be called early (e.g., on the homepage) to improve UX.
 */
export async function prefetchRemoveBgModel() {
  try {
    // We use the 'small' model as configured in our lib
    await preload({ model: 'small' });
    console.log("AI Model pre-fetched successfully");
  } catch (error) {
    // Fail silently as this is just an optimization
    console.error("Failed to pre-fetch AI model:", error);
  }
}
