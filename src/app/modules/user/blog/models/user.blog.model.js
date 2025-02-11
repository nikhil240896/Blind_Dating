const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    title:{
        type:String,
        required:true,
        trim:true,
    },
    description:{
        type:String,
        required:true,
        trim:true,
    },
    image:[{
        type:String,
    }]
});

const Blog= mongoose.model('BlogPost',userSchema);
module.exports ={Blog};