const mongoose=require('mongoose');

const blogSchema=new mongoose.Schema({
  headline:{
    type:String,
    required:true,
    
  },
  content:{
    type:String,
    required:true,
    

  },
  likes:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:'Like',
  }],
  comments:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:'Comment',
  }],
  datePublished:{
    type:Date,
    default:Date.now
  },
  updatedAt:{
    type:Date,
    default:Date.now
  },
  Author:{
    type:String,
    required:true,
    trim:true
  }

})
module.exports=mongoose.model('Blog',blogSchema);