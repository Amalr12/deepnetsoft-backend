const mongoose = require("mongoose")

const menuSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    image: {
        type: String,
       default:""
    },
     desc: {
        type: String,
         required: true
    }

})

const menu = mongoose.model("menu", menuSchema)
module.exports = menu