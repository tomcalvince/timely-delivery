import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "legacy", "index.html"), "utf8");
const script = html.match(/<script>([\s\S]*)<\/script>/)?.[1] ?? "";
const cut = script.indexOf("const PAGES=");
const defs = cut > 0 ? script.slice(0, cut) : script;
const fn = new Function(
  defs +
    "\nreturn { SVC, CTY, STEPS, WAYS, IND, FAQ, ART, META, NAV, FOOT, CONTACT_EMAIL, CONTACT_HOURS, SVCIMG, IMG };",
);
const data = fn();
const out = join(root, "lib", "content");
mkdirSync(out, { recursive: true });
for (const [k, v] of Object.entries(data)) {
  writeFileSync(join(out, `${k.toLowerCase()}.json`), JSON.stringify(v, null, 2));
}
console.log("extracted", Object.keys(data).join(", "));