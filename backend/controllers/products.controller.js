const db = require("../db/models");
// const db = require('../db/models/index') //Esto es lo mismo que arriba

module.exports = {
    list: async (req, res) => {
        try {
            let products = await db.Product.findAndCountAll();
            const response = {
                message: "Listado de productos",
                count: products.count,
                data: products.rows,
            };
            res.json(response);
        } catch (error) {
            console.log(error.message);
            res.json(error);
        }
    },
    last: async (req, res) => {
        try {
            let product = await db.Product.findOne({
                order: [["createdAt", "desc"]],
                // order: [['id', 'desc']]
            });
            const response = {
                message: "Ultimo producto agregado",
                data: product,
            };
            res.json(response);
        } catch (error) {
            console.log(error.message);
            res.json(error);
        }
    },
    detail: async (req, res) => {
        try {
            let product = await db.Product.findByPk(req.params.id);
            let response;
            if (product) {
                response = {
                    message: "Detalle del producto",
                    data: product,
                };
            } else {
                response = {
                    message: "El producto solicitado no existe",
                    data: product,
                };
            }

            res.json(response);
        } catch (error) {
            console.log(error.message);
            res.json(error);
        }
    },
    newProd: async (req, res) => {
        try {
            const { name, description, price } = req.body;

            const newProduct = {
                name: name,
                description: description,
                price: price,
            };

            const result = db.Product.create(newProduct);
            const response = {
                message: "Nuevo producto agregado",
                result,
            };
            res.json(response);
        } catch (error) {
            console.log(error.message);
            res.json(error);
        }
    },
    deleteProd: async (req, res) => {
        try {
            const result = await db.Product.destroy({
                where: {
                    id: req.params.id,
                },
            });

            let response;

            if (result) {
                response = {
                    message: "Producto borrado correctamente",
                    result,
                };
            } else {
                response = {
                    message: "El producto que intentas eliminar no existe",
                    result,
                };
            }
            res.json(response);
        } catch (error) {
            console.log(error.message);
            res.json(error);
        }
    },
};
