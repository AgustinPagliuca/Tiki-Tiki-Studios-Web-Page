// El juego destacado enlaza únicamente a su propio sitio, en Inicio y en Juegos.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

for (const locale of ["es", "en"]) {
  test(`${locale}: el único botón del juego destacado es su sitio`, () => {
    const dict = JSON.parse(readFileSync(new URL(`../src/dictionaries/${locale}.json`, import.meta.url), "utf8"));
    for (const featured of [dict.home.featured, dict.games.featured]) {
      assert.deepEqual(Object.keys(featured).filter((key) => key.startsWith("cta")), ["ctaSite"]);
      assert.equal(featured.ctaSite, "vetusrex.online");
    }
  });
}
