const mongoose = require("mongoose")

const linkSchema = new mongoose.Schema({
    longlink : {
        type:String,
        required : true
    },
    shortlink : {
        type: String,
        required : true,
        unique : true
    },
    owner :{
        type : mongoose.Schema.Types.ObjectId,
        ref : "user"
    }
},{timestamps:true})

const linkModel = mongoose.model("link",linkSchema)

module.exports = linkModel