const db = require("../config/db");

async function getAllCategories(req, res) {
  try {
    const [result] = await db.query(`SELECT id, nome as name FROM categorias`);

    res.status(200).send(result);
  } catch (error) {
    res.status(500).send("Erro interno do servidor");
    console.log(error);
  }
}

module.exports = {
  getAllCategories,
};
