module.exports = {
    list: (req, res) =>{
        const response = {
            message: 'Listado de productos'
        }
        res.json(response)
    },
    detail: (req, res) =>{
        const response = {
            message: 'detalle de producto'
        }
        res.json(response)
    },
    newProd:  (req, res) =>{
        const response = {
            message: 'Nuevo producto'
        }
        res.json(response)
    },
    deleteProd: (req, res) =>{
        const response = {
            message: 'Nuevo producto'
        }
        res.json(response)
    },

}