import { copyFile, mkdir } from "node:fs/promises";

const source = new URL("./node_modules/three/", import.meta.url);
const target = new URL("../../egouts/vendor/", import.meta.url);
await mkdir(target, { recursive: true });
for (const name of ["three.module.js", "three.core.js"]) {
  await copyFile(new URL("build/" + name, source), new URL(name, target));
}
await copyFile(new URL("LICENSE", source), new URL("THREE-LICENSE.txt", target));
console.log("Three.js copied locally with its MIT license.");
