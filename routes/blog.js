const express=require('express');
const router=express.Router();
const {createPost}=require('../controllers/postController');
const {createComment}=require('../controllers/commentController');
const {retrievePost,retrievePostById}=require('../controllers/postController');
const { likePost} = require('../controllers/likeController');



router.post('/post/create',createPost);
router.get('/post/posts',retrievePost);
router.get('/post/:id',retrievePostById);
router.post('/comment/create',createComment)
router.post('/post/like',likePost);
//router.post('/post/unlike',unlikePost);
module.exports=router;


