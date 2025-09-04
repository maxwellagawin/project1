const mongoose = require("mongoose")

mongoose.connect('mongodb://localhost:27017/test')

const candidateschema = mongoose.Schema({
    Name:{
        type:String,
        require:true
    },Image:{
        type:String,
        require:true
    },Section:{
        type:String,
        require:true
    },Votes:{
        type:Number,
        require:true
    }
})

const candidatedb= new mongoose.model('candidate1', candidateschema)
module.exports= candidatedb