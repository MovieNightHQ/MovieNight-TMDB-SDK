import { ENDPOINT_REGISTRY } from "../src/endpoints/registry.js";

const SPEC_URL = "https://developer.themoviedb.org/openapi/tmdb-api.json";
const HTTP_METHODS = new Set(["get", "post", "put", "delete", "patch"]);

function normalizePath(path: string): string {
  return path.replace(/\{[^}]+\}/g, "{}");
}

interface OpenAPISpec {
  paths?: Record<string, Record<string, unknown>>;
}

async function main() {
  console.log(`Fetching TMDB OpenAPI spec from ${SPEC_URL}...`);
  const response = await fetch(SPEC_URL, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch TMDB OpenAPI spec: ${response.status} ${response.statusText}`,
    );
  }

  const spec = (await response.json()) as OpenAPISpec;
  const specPaths = spec.paths ?? {};

  const specOps = new Map<string, string>();
  for (const [path, methods] of Object.entries(specPaths)) {
    for (const method of Object.keys(methods)) {
      const lower = method.toLowerCase();
      if (!HTTP_METHODS.has(lower)) continue;
      const key = `${lower.toUpperCase()} ${normalizePath(path)}`;
      specOps.set(key, `${lower.toUpperCase()} ${path}`);
    }
  }

  const registryV3Ops = new Map<string, string>();
  const duplicates: string[] = [];

  for (const entry of ENDPOINT_REGISTRY) {
    if (entry.version !== 3) continue;
    const key = `${entry.method} ${normalizePath(entry.path)}`;
    if (registryV3Ops.has(key)) {
      duplicates.push(`${entry.id} (${entry.method} ${entry.path})`);
    }
    registryV3Ops.set(key, `${entry.id} (${entry.method} ${entry.path})`);
  }

  const missingInRegistry: string[] = [];
  for (const [key, raw] of specOps.entries()) {
    if (!registryV3Ops.has(key)) {
      missingInRegistry.push(raw);
    }
  }

  const extraInRegistry: string[] = [];
  for (const [key, label] of registryV3Ops.entries()) {
    if (!specOps.has(key)) {
      extraInRegistry.push(label);
    }
  }

  console.log(`Spec v3 operations: ${specOps.size}`);
  console.log(`Registry v3 operations: ${registryV3Ops.size}`);
  console.log(
    `Registry total (v3 + v4): ${ENDPOINT_REGISTRY.length}`,
  );

  if (duplicates.length > 0) {
    console.error("\nDuplicate v3 operations in registry:");
    for (const d of duplicates) console.error(`  - ${d}`);
  }

  if (missingInRegistry.length > 0) {
    console.error("\nMissing in registry (present in TMDB OpenAPI spec):");
    for (const m of missingInRegistry) console.error(`  - ${m}`);
  }

  if (extraInRegistry.length > 0) {
    console.error("\nExtra in registry (not in TMDB OpenAPI spec):");
    for (const e of extraInRegistry) console.error(`  - ${e}`);
  }

  if (
    duplicates.length > 0 ||
    missingInRegistry.length > 0 ||
    extraInRegistry.length > 0
  ) {
    process.exit(1);
  }

  console.log("\nCoverage check passed: 100% v3 match with TMDB OpenAPI spec.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
