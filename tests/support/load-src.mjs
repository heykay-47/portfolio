import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import ts from "typescript";

const src = new URL("../../src/", import.meta.url);
const compilerOptions = {
  jsx: ts.JsxEmit.ReactJSX,
  module: ts.ModuleKind.ESNext,
  target: ts.ScriptTarget.ESNext,
};

function srcUrl(specifier, parentURL) {
  if (specifier.startsWith("@/")) return new URL(specifier.slice(2), src);
  if (specifier.startsWith(".") && parentURL?.startsWith(src.href)) return new URL(specifier, parentURL);
}

registerHooks({
  resolve(specifier, context, next) {
    const base = srcUrl(specifier, context.parentURL)?.href;
    const url = base && [".ts", ".tsx"].map((ext) => base + ext).find((file) => existsSync(new URL(file)));
    return url ? { url, shortCircuit: true } : next(specifier, context);
  },
  load(url, context, next) {
    if (!url.startsWith(src.href) || !/\.tsx?$/.test(url)) return next(url, context);
    const source = readFileSync(new URL(url), "utf8");
    return {
      format: "module",
      source: ts.transpileModule(source, { compilerOptions }).outputText,
      shortCircuit: true,
    };
  },
});
