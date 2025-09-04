const mongoose = require('mongoose')

mongoose.connect('mongodb://localhost:27017/test')

const scheduletimeschema= mongoose.Schema({
    Name:{
        type:String,
        require:true
    },
    Startdate:{
        type:String,
        require:true
    },
    Enddate:{
        type:String,
        require:true
    },
    Starttime:{
        type:String,
        require:true
    },
    Endtime:{
        type:String,
        require:true
    },
    CandidatesId:{
        type: [String],
        require:true
    },publish:{
        type:Boolean,
        require:true
    }
})

const scheduletime = new mongoose.model('scheduletime1',scheduletimeschema)

module.exports=scheduletime
