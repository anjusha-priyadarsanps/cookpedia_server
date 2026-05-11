require('dotenv').config()
const express=require('express')
const cors=require('cors')
require('./db/dbConnection')
const router=require('./routes/router')

const cookpediaServer=express()
cookpediaServer.use(cors())
cookpediaServer.use(express.json())
cookpediaServer.use(router)
const PORT=process.env.PORT||3000
cookpediaServer.listen(PORT,()=>{
    console.log(`cookpediaserver Running at port ${PORT} and waiting for client request`);
    
})
cookpediaServer.get('/',(req,res)=>{
    res.send('<h1 style="color:red">cookpediaserver Running  and waiting for client request</h1>')

})