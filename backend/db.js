const mysql = require('mysql2');
const connction = mysql.createConnection({
    host: "localhost",
    user:"root",
    password: "Kssantana@11",
    database: "db_petshop"
});

connction.connect((err) => {
    if(err) throw err;
    console.log("Conecção ao banco de dados bem sucedido")
});

module.exports = connction;