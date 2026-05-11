const mongoose=require('mongoose')
const connectionString=process.env.connection_string
mongoose.connect(connectionString).then(res=>{
    console.log("MongoDBAtlas connected to cookpediaServer");
    
}).catch(err=>{
    console.log("Connection failed");
    console.log(err);
    
    
})