import { isAbsolute, resolve } from "node:path";
import { execFileSync } from "node:child_process";
import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";

const handoffSourceMaps = process.env.SENTRY_MAP_HANDOFF === "true";

async function injectServerDebugIds({ distDir }: { distDir: string }) {
  const cli = process.env.SENTRY_HANDOFF_CLI;
  if (!cli || !isAbsolute(cli)) {
    throw new Error("Missing the verified Sentry CLI for the source-map handoff.");
  }
  execFileSync(cli, ["sourcemaps", "inject", "."], {
    cwd: resolve(distDir, "server"),
    env: { HOME: process.env.RUNNER_TEMP, NODE_ENV: "production" },
    stdio: "inherit",
  });
}

const nextConfig: NextConfig = {
  ...(process.env.NEXT_R2 === "true"
    ? { assetPrefix: "https://assets-aigrounds.tsilva.eu/site-assets/next" }
    : {}),
  // The prebuilt chat function must retain the build's release ID at startup.
  experimental: { runtimeServerDeploymentId: false },
  productionBrowserSourceMaps: handoffSourceMaps,
  ...(handoffSourceMaps ? { compiler: { runAfterProductionCompile: injectServerDebugIds } } : {}),
  turbopack: {
    ...(handoffSourceMaps ? { debugIds: true } : {}),
    root: process.cwd(),
  },
};

const isHostedBuild = process.env.VERCEL === "1" && Boolean(process.env.VERCEL_DEPLOYMENT_ID);

export default withSentryConfig(nextConfig, {
  bundleSizeOptimizations: { excludeDebugStatements: true },
  sourcemaps: { disable: handoffSourceMaps || !isHostedBuild },
  webpack: { disableSentryConfig: !isHostedBuild },
  useRunAfterProductionCompileHook: isHostedBuild && !handoffSourceMaps ? undefined : false,
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  authToken: isHostedBuild && !handoffSourceMaps ? process.env.SENTRY_AUTH_TOKEN : undefined,
  silent: !process.env.CI,
  widenClientFileUpload: true,
});
