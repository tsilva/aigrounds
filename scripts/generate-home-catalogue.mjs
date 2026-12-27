import { existsSync } from "node:fs";
import { registerHooks } from "node:module";

// Resolve the application's extensionless TypeScript imports only while loading
// the build-time metadata. The browser receives the packed public cards alone.
export async function generateHomeCatalogue(dates) {
  const source = new URL("../src/", import.meta.url);
  const hooks = registerHooks({
    resolve(specifier, context, next) {
      if (context.parentURL?.startsWith(source.href) && /^(?:@|\.\.?)\//.test(specifier)) {
        const file = specifier.startsWith("@/")
          ? new URL(specifier.slice(2) + ".ts", source)
          : new URL(specifier + ".ts", context.parentURL);
        if (existsSync(file)) return { url: file.href, shortCircuit: true };
      }
      return next(specifier, context);
    },
  });
  try {
    const { buildHomeCatalogue } = await import("../src/lib/build-home-catalogue.ts");
    return buildHomeCatalogue(dates);
  } finally {
    hooks.deregister();
  }
}
