import { readFileSync } from "node:fs";

/**
 * Lê o .env sem bibliotecas. O valor é tudo o que vem depois do primeiro "=",
 * sem cortar no "#" (senhas podem ter esse caractere); aspas em volta são
 * removidas. O que já está no ambiente (ecosystem.config.cjs) tem prioridade.
 */
export function loadEnv(path) {
  let text;
  try {
    text = readFileSync(path, "utf8");
  } catch {
    return;
  }
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq < 1) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (value.length >= 2 && (value[0] === '"' || value[0] === "'") && value.at(-1) === value[0]) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = value;
  }
}
