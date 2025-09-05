const Blog=require('../models/Blog')

//creating a post
exports.createPost=async(req,res)=>{
  try{
    const{headline,content,Author}=req.body;
    const Post=new Blog({
      headline,content,Author,
    })
      const savedPost=await Post.save();
    res.status(201).json({
      success:true,
      message:'Post created successfully',
      data:savedPost
    })
  }


   
  catch(error){
    res.status(500).json({
      success:false,
      message:'Post creation failed',
      error:error.message
    })
  }
}
exports.retrievePost=async(req,res)=>{
  try{
   const posts=await Blog.find().populate('comments').exec();//.populate('likes')
   res.status(200).json({
    success:true,
    message:'Posts retrieved successfully',
    data:posts
   })
  }
  catch(error){
    res.status(500).json({
      success:false,
      message:'Failed to retrieve posts',
      error:error.message ,
    }) 

    }

    
  
}
exports.retrievePostById=async(req,res)=>{
  try{
    const postId=req.params.id; 
    const post=await Blog.findById(postId);
    if(!post){
      return res.status(404).json({
        success:false,
        message:'Post not found'
      })
    } 
    res.status(200).json({
      success:true,
      message:'Post retrieved successfully',
      data:post,  
    })
  }  catch(error){
    res.status(500).json({
      success:false,
      message:'Failed to retrieve post',
      error:error.message ,
    })

    }
  }