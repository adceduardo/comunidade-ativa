const db = require("../config/db");

async function getAllAnuncios(req, res) {
  const [rows] = await db.query(
    `SELECT a.id, a.creditos as credits, a.titulo as title, a.descricao as description, a.data as date, a.tipo as type, u.nome as user,
    (
      SELECT COALESCE(
        JSON_ARRAYAGG(
          JSON_OBJECT(
            'id_origin', ca.id,
            'id_categorie', c.id,
            'description', c.nome 
          )
        ),
        JSON_ARRAY()
      
      ) FROM categorias_anuncios ca
        LEFT JOIN categorias c on ca.id_categoria = c.id
       WHERE ca.id_anuncio = a.id
    ) as categories

    FROM anuncios a JOIN usuarios u on a.id_proprietario = u.id`,
  );

  console.log(rows);

  res.status(200).send(rows);
}

module.exports = {
  getAllAnuncios,
};
