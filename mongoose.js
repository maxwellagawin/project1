const mongoose = require('mongoose')

mongoose.connect('mongodb://localhost:27017/test')

const adminloginschema = mongoose.Schema({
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
const adminlogin = new mongoose.model('adminlogin1',adminloginschema)

module.exports= adminlogin

