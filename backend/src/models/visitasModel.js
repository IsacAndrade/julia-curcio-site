import { getDb } from "../config/dbConfig.js";

function colecao() {
  return getDb().collection("visitas");
}

export async function somarVisita() {
  await colecao().updateOne(
    { _id: "site" },
    { $inc: { total: 1 }, $setOnInsert: { criadoEm: new Date() } },
    { upsert: true },
  );
  const doc = await colecao().findOne({ _id: "site" });
  return doc?.total || 0;
}

export async function lerVisitas() {
  const doc = await colecao().findOne({ _id: "site" });
  return doc?.total || 0;
}
