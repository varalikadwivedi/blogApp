const mongoose=require('mongoose');
require('dotenv').config();

const databaseConnect=()=>{
  mongoose.connect(process.env.MONGO_URL,{
    useNewUrlParser:true,
    useUnifiedTopology:true,
  })
  .then(()=>
  console.log('Database connected successfully'))
  .catch((error)=>{console.log('Database connection failed')
  console.error(error.message)
process.exit(1)}
);
}
module.exports=databaseConnect;