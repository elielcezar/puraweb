/**
 * Arquivos em DATA_DIR (fora da pasta do código, para sobreviver aos deploys):
 *  relatorios/<id>.json  o relatório público (sem nome nem telefone)
 *  leads.jsonl           um contato por linha: nome, WhatsApp, site, aceite
 */
import { appendFile, mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

const VALID_ID = /^[A-Za-z0-9_-]{8,40}$/;

export async function createStore(dir) {
  const reportsDir = path.join(dir, "relatorios");
  await mkdir(reportsDir, { recursive: true, mode: 0o700 });
  const reportFile = (id) => path.join(reportsDir, `${id}.json`);

  return {
    async saveReport(report) {
      const target = reportFile(report.id);
      const tmp = `${target}.${process.pid}.tmp`;
      await writeFile(tmp, JSON.stringify(report), { mode: 0o600 });
      await rename(tmp, target);
    },

    async loadReport(id) {
      if (!VALID_ID.test(id)) return null;
      try {
        return JSON.parse(await readFile(reportFile(id), "utf8"));
      } catch (err) {
        if (err.code === "ENOENT") return null;
        throw err;
      }
    },

    async addLead(lead) {
      await appendFile(path.join(dir, "leads.jsonl"), `${JSON.stringify(lead)}\n`, { mode: 0o600 });
    },
  };
}
