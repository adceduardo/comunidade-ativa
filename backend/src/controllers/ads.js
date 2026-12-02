const db = require("../config/db");

async function getAllAnuncios(req, res) {
  
  
  const [rows] = await db.query(
    `SELECT a.id, a.creditos, a.titulo, a.descricao, a.data, a.tipo, u.nome
    FROM anuncios a JOIN usuarios u on a.id_proprietario = u.id`,
  );

  console.log(rows);

  result = [];
  rows.map((row) => {
    const { id, creditos, titulo, descricao, data, tipo, nome } = row;

    result.push({
      id: id,
      credits: creditos,
      title: titulo,
      description: descricao,
      date: data,
      type: tipo,
      user: nome,
    });
  });

  res.status(200).send(result);
}

module.exports = {
  getAllAnuncios,
};
