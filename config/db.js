const mongoose=require('mongoose')
const connectionString=process.env.dbConnectionString

mongoose.connect(connectionString).then(res=>{
    console.log("MongoDB database successfully connected with user-profile server");
    
}).catch(error=>{
    console.log("connection failed",error);
    
})