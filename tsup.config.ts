import { readFile, writeFile } from "node:fs/promises";
import { defineConfig } from "tsup";

export default defineConfig([
  {
    entry: {
      index: "src/index.ts",
      "server/proxy": "src/server/proxy.ts",
      "next/index": "src/next/index.ts",
      "react/queries": "src/react/queries.ts",
    },
    format: ["esm", "cjs"],
    dts: true,
    clean: true,
    sourcemap: true,
    treeshake: true,
    external: ["react", "@tanstack/react-query", "next"],
  },
  {
    entry: {
      "react/index": "src/react/index.ts",
    },
    format: ["esm", "cjs"],
    dts: true,
    clean: false,
    sourcemap: true,
    treeshake: true,
    external: ["react", "@tanstack/react-query", "next"],
    async onSuccess() {
      for (const file of ["dist/react/index.js", "dist/react/index.cjs"]) {
        const content = await readFile(file, "utf8");
        if (!content.startsWith('"use client";')) {
          await writeFile(file, `"use client";\n${content}`, "utf8");
        }
      }
    },
  },
]);
