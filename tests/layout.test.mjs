// Extensiones del navegador (ej. ColorZilla) agregan atributos al <body> antes de
// que React hidrate. Sin suppressHydrationWarning eso dispara un error en consola.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

test("el body tolera atributos agregados por extensiones", () => {
  const layout = readFileSync(new URL("../src/app/layout.tsx", import.meta.url), "utf8");
  assert.match(layout, /<body\b[^>]*\bsuppressHydrationWarning\b/);
});
