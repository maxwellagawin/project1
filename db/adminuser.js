const mongoose = require('mongoose')

mongoose.connect('mongodb://localhost:27017/test')

const adminuserschema = mongoose.Schema({
    id:{
        type:String,
    },
    username:{
        type:String,
        require:true
    },
    password:{
        type:String,
        require: true
    }
})
const adminuser = new mongoose.model('adminuser1',adminuserschema)

module.exports= adminuser

