import { lerVisitas, somarVisita } from "../models/visitasModel.js";

export async function postVisita(_req, res) {
  res.status(200).json({ total: await somarVisita() });
}

export async function getVisitas(_req, res) {
  res.status(200).json({ total: await lerVisitas() });
}
