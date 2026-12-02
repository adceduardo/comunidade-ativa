require("dotenv").config();
const express = require("express");
const cors = require("cors");
const routes = require("./routes");
const checkDb = require("./src/config/check_db");

const app = express();
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
  }),
);
app.use(express.json());
app.use(routes);

const PORT = process.env.PORT || 3333;

async function startServer() {
  try {
    await checkDb();
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  } catch (error) {
    console.error("Servidor não iniciado", error);
    process.exit(1);
  }
}

startServer();
