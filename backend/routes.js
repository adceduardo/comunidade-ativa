const { Router } = require("express");
const { getTeste } = require("./src/controllers/ads");

const routes = Router();

routes.get("/", (req, res) => {
  res
    .status(200)
    .send({ status: "ok", message: "API Comunidade Ativa rodando" });
});

routes.get("/teste", getTeste)

module.exports = routes;
