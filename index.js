const express=require('express');
const app=express();

require('dotenv').config();
const PORT=process.env.PORT || 3000;
app.use(express.json());


const blogRoute=require('./routes/blog')
app.use('/api/v1/blog',blogRoute);

app.listen(PORT,()=>{
  console.log(`Server is running on port ${PORT}`);
})
const  databaseConnect=require('./config/database');
databaseConnect();

app.get('/',(req,res)=>{
  res.send(`<h1>Welcome to Blog API</h1>`)
})