import db from "../config/db.js";

export async function getTeste(req, res) {
  const [rows] = await db.query(``);

  console.log(rows);

  res.status(200).send(rows);
}
