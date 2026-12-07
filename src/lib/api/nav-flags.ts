import { cache } from "react";
import { getFeatures } from "./public";

/** School notes are rendered from the bundled catalog. Uploads depend on the current API configuration. */
export const getNavFlags = cache(async () => {
  const features = await getFeatures();
  return {
    uploads: features.uploads,
    notes: true,
  };
});
