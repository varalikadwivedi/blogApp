const mongoose=require('mongoose');

//route handler
const commentSchema=new mongoose.Schema({
  postId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'Blog',
    required:true
  },
  user:{
    type:String,
    required:true,
    trim:true
  },
body:{
    type:String,
    required:true,
    trim:true
  }
})
module.exports=mongoose.model('Comment',commentSchema);