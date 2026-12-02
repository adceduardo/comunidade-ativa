const pool = require("./db");

async function checkDb() {
  try {
    await pool.query("SELECT 1");
    console.log("MySQL conectado com sucesso");
  } catch (error) {
    console.log(error.message);
    console.error("Erro de conexão com o MySQL: ", error.message);
    throw error;
  }
}

module.exports = checkDb
