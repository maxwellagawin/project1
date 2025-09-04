const mongoose = require('mongoose')

mongoose.connect('mongodb://localhost:27017/test')

const votersloginschema = mongoose.Schema({
    id:{
        type:String,
    },Name:{
        type:String,
        require:true
    },Enrollment:{
        type:String,
        require:true
    },Graduation:{
        type:String,
        require:true
    },
    username:{
        type:String,
        require:true
    },password:{
        type:String,
        reqiure:true
    },
    Oldstudent:{
        type:Boolean,
        require:true
    }

})
const voterslogin = new mongoose.model('voterslogin1',votersloginschema)
module.exports = voterslogin