const mongoose = require("mongoose")

mongoose.connect('mongodb://localhost:27017/test')

const registersectionschema = mongoose.Schema({
    section:{
        type:String
    }
})

const registersectiondb= new mongoose.model('registersection1', registersectionschema)
module.exports= registersectiondb