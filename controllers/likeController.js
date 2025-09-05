//import models
const Like=require('../models/Likes')
const Blog=require('../models/Blog')

//business logic

exports.likePost=async(req,res)=>{
  try{
    //fetch data from request body
    const{postId,user}=req.body;

    const Like=new Like({
      postId,
      user
    })
        const savedLike=await like.save();
    //check if the post exists
    const updatepost=await Blog.findByIdAndUpdate(postId,{$push:{likes:savedLike._id}},{new:true}).populate('likes').exec();
    res.status(201).json({
      success:true,
      message:'Post liked successfully',
      data:updatepost
    })
  }
  catch(error){
    res.status(500).json({
      success:false,
      message:'Failed to like the post',
      error:error.message
    })
  }

  exports.unlikePost=async (req,res)=>{
    try{
      const{postId,user}=req.body;
      const deletedLike=await Like.findOneAndDelete({postId,user});
    
      const updatedPost=await Blog.findByIdAndUpdate(postId,{
        $pull:{likes:deletedLike._id}
      },{new:true}).populate('likes').exec();
      res.status(200).json({
        success:true,
        message:'Post unliked successfully',
        data:updatedPost
      })

    }
    catch(error){
      res.status(500).json({
        success:false,
        message:'Failed to unlike the post',
        error:error.message
      })
    } 


  } 
}
