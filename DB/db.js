// Instanciar sequelize y exportarlo
const { Sequelize } = require("sequelize");
const stringDb = process.env.STRING_DB;
const sequelize = new Sequelize(stringDb);

//otra forma
/*const sequelize = new Sequelize("autos_2025_c2", "root", "1234", {
    dialect: "mysql",
    host: "localhost",
    port: "3306",
});*/

//sequelize.sync({force: true});

// requiere importa, module.exports exporta
module.exports = sequelize;