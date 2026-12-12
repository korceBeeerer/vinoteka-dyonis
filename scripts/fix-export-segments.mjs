// Oprava statického exportu Next.js 16 (spouští se automaticky po `npm run build`).
//
// Next ukládá data pro rychlou navigaci podstránek do podsložky
// (out/kontakt/__next.kontakt/__PAGE__.txt), ale prohlížeč je hledá pod plochým
// názvem (out/kontakt/__next.kontakt.__PAGE__.txt) -> 404 a zbytečné načítání
// celé stránky při kliknutí v menu. Skript vytvoří ploché kopie vedle složek.
import { cpSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";

function filesUnder(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? filesUnder(path) : [path];
  });
}

function walk(dir) {
  let copied = 0;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (!statSync(path).isDirectory()) continue;
    if (name.startsWith("__next.")) {
      for (const file of filesUnder(path)) {
        const flat = join(dir, `${name}.${relative(path, file).split(sep).join(".")}`);
        if (!existsSync(flat)) {
          cpSync(file, flat);
          copied++;
        }
      }
    } else if (name !== "_next") {
      copied += walk(path);
    }
  }
  return copied;
}

if (existsSync(OUT)) {
  console.log(`fix-export-segments: vytvořeno ${walk(OUT)} plochých kopií`);
}
