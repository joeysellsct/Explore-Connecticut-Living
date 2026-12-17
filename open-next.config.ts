import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Public guides change only on a reviewed rebuild. No writable cache or ISR.
export default defineCloudflareConfig({incrementalCache: staticAssetsIncrementalCache});
