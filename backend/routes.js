const { Router } = require("express");
const { getAllAnuncios } = require("./src/controllers/ads");

const routes = Router();

routes.get("/", (req, res) => {
  res
    .status(200)
    .send({ status: "ok", message: "API Comunidade Ativa rodando" });
});

routes.get("/anuncios", getAllAnuncios)

module.exports = routes;
