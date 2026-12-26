// Gate test del equipo: datos de los diccionarios contra assets y redes soportadas.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const members = (locale) => JSON.parse(read(`src/dictionaries/${locale}.json`)).about.team.members;

const es = members("es");
const en = members("en");

// Todavía no mandaron su foto. Sacar de la lista al agregarla.
const PENDING_AVATARS = ["Nahuel Bergamo", "Simón Pardo", "Matias Ignacio Cid Montes"];

test("es y en comparten nombre, foto y redes de cada miembro", () => {
  const shared = (list) => list.map(({ name, avatar, social }) => ({ name, avatar, social }));
  assert.deepEqual(shared(en), shared(es));
});

test("cada foto existe en public/", () => {
  for (const { name, avatar } of es.filter((m) => !PENDING_AVATARS.includes(m.name))) {
    assert.ok(existsSync(new URL(`../public${avatar}`, import.meta.url)), `${name}: falta ${avatar}`);
  }
});

test("Team.tsx sabe mostrar todas las redes cargadas", () => {
  const supported = [...read("src/components/about/Team.tsx").matchAll(/key: "(\w+)"/g)].map((m) => m[1]);
  for (const { name, social } of es) {
    for (const key of Object.keys(social)) assert.ok(supported.includes(key), `${name}: red sin ícono "${key}"`);
  }
});

test("cada link apunta al dominio de su red", () => {
  const hosts = {
    linkedin: "www.linkedin.com",
    artstation: "www.artstation.com",
    instagram: "www.instagram.com",
    cara: "cara.app",
  };
  for (const { name, social } of es) {
    for (const [key, href] of Object.entries(social)) {
      if (href === "#") continue; // placeholder hasta tener el link real
      const url = new URL(href);
      assert.equal(url.protocol, "https:", `${name}: ${href}`);
      assert.equal(url.host, hosts[key], `${name}: ${href}`);
    }
  }
});
