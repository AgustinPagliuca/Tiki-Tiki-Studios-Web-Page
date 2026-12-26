// Las redes del estudio apuntan a un perfil real (no a la home de la red) y el
// handle visible en Contacto es el mismo que el del link.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import ts from "typescript";

// Se transpila a mano porque Node 20 no importa .ts directamente.
const source = readFileSync(new URL("../src/lib/constants.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
const { EXTERNAL_LINKS, STUDIO } = await import(`data:text/javascript,${encodeURIComponent(outputText)}`);

const NETWORKS = { instagram: "www.instagram.com", x: "x.com", youtube: "www.youtube.com" };

for (const [key, host] of Object.entries(NETWORKS)) {
  test(`${key}: link y handle coinciden`, () => {
    const url = new URL(EXTERNAL_LINKS[key]);
    assert.equal(url.protocol, "https:");
    assert.equal(url.host, host);
    const profile = url.pathname.replaceAll("/", "").replace(/^@/, "");
    assert.equal(`@${profile}`, STUDIO[`${key}Handle`]);
  });
}

test("el email usa un dominio propio", () => {
  assert.equal(STUDIO.email.split("@")[1], new URL(EXTERNAL_LINKS.vetusRexSite).host);
});
