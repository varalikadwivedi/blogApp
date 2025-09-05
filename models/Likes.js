const mongoose=require('mongoose');

const likeschema=new mongoose.Schema({
  postId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'Blog',
    required:true
  },
  user:{
    type:String,
    required:true,  
    trim:true
  }
})
module.exports=mongoose.model('Like',likeschema);