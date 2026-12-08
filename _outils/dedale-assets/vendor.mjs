import { copyFile, mkdir, readFile, rm } from "node:fs/promises";
import { build } from "esbuild";

/* Only the Three.js names used by dedale-3d.js are bundled, tree-shaken and minified.
   Run again after using a new THREE.* name in dedale-3d.js. */
const source = new URL("./node_modules/three/", import.meta.url);
const target = new URL("../../egouts/vendor/", import.meta.url);
const scene = await readFile(new URL("../../dedale-3d.js", import.meta.url), "utf8");
const names = [...new Set([...scene.matchAll(/\bTHREE\.([A-Za-z_$][\w$]*)/g)].map((m) => m[1]))].sort();
await mkdir(target, { recursive: true });
await build({
  stdin: { contents: `export { ${names.join(", ")} } from "three";`, resolveDir: new URL(".", import.meta.url).pathname.replace(/^\/(\w:)/, "$1"), loader: "js" },
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2020",
  legalComments: "inline",
  outfile: new URL("three.dedale.min.js", target).pathname.replace(/^\/(\w:)/, "$1"),
  logLevel: "warning",
});
await copyFile(new URL("LICENSE", source), new URL("THREE-LICENSE.txt", target));
for (const old of ["three.module.js", "three.core.js"]) await rm(new URL(old, target), { force: true });
console.log(`Three.js: ${names.length} names bundled in egouts/vendor/three.dedale.min.js, with its MIT license.`);