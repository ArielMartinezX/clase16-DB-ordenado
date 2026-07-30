const { where } = require("sequelize");
const Auto = require("../MODELS/auto");

const router = require("express").Router();

// CREATE
router.post("/", async (req, res) => {
    try {
        //const body = request.body;
        //console.log(req.body);
        
        const { precio, marca } = req.body;
        const creado = await Auto.create({
            precio: precio,
            marca: marca,
            // modelo: "8",
            // fechaSalida: "1960-10-10",
        });
        // 200-> Ok
        // 201 -> Created
        res.status(201).send(creado);
        
    } catch (error) {
        if(error instanceof TypeError){
            res.status(400).send({message: "Falta precio o marca"});
        } else{
            console.log(error);
            res.status(500).send( {message: "Error interno"} );
        }
        
    }
});

// READ
router.get("/", async (req, res) => {
    try {
        // SELECT * FROM autos -> se puede usar otra sintaxis importando algo parecido a OP
        const resultado = await Auto.findAll();
        res.status(201).send(resultado);
    } catch (error) {
        res.status(500).send( {message: "Error interno"} );
    }
});

// READ
router.get("/:id", async (req, res) => {
    try {
        const resultado = await Auto.findByPk(req.params.id);
        res.status(200).send(resultado);
    } catch (error) {
        console.log(error);
        
        res.status(500).send( {message: "Error interno"} );
    }
});

// UPDATE
router.put("/:id", async (req, res) => {
    try {
        const { precio, marca } = req.body;
        const resultado = await Auto.update( 
            {
                marca: marca, 
                precio: precio, 
            },
            {
                where: {
                    id: req.params.id,
                },
            }
        );
        res.status(200).send(resultado);
    } catch (error) {
        res.status(500).send( {message: "Error interno"} );
    }
});

// DELETE
router.delete("/:id", async (req, res) => {
    try {
        const resultado = await Auto.destroy({
            where: {
                id: req.params.id,
            },
        });
        res.status(200).send(resultado);
    } catch (error) {
        res.status(500).send( {message: "Error interno"} );
    }
});

module.exports = router;