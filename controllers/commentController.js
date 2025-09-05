//import model
const Comment=require('../models/commentModel')
const Blog=require('../models/Blog')

//bussiness logic

exports.createComment=async(req,res)=>{
  try{
   // fetch data from request body
    const {postId,user,body}=req.body;
    //create new comment
    const newComment=new Comment({
      postId,
      user,
      body
    })
    //save comment to db
    const savedComment=await newComment.save();
  //finding the post
  const updatedPost=await Blog.findByIdAndUpdate(postId,{
    $push:{comments:savedComment._id}
  },{new:true})//to return the updated post
  .populate('comments')//populate comments array with comment details
  .exec();
  res.status(201).json({
    success:true,
    message:'Comment created successfully',
    data:updatedPost  
  })
  
  }
  catch(error){
    res.status(500).json({
      success:false,
      message:'Failed to create comment',
      error:error.message
    })


  }}