const testimonials=require('../models/testimonyModel')

exports.addTestimonyController=async(req,res)=>{
    console.log("inside addTestimonyController");

    const{name,email,message}=req.body

    try{
        const newTestimony=new testimonials({name,email,message})
        await newTestimony.save()
        res.status(200).json(newTestimony)
    }
    
    catch(err){
        res.status(500).json(err)
    }
}

exports.getTestimonyController=async(req,res)=>{
    console.log("inside getTestimonyController");


    try{
        const feedbackList=await testimonials.find()
        
        res.status(200).json(feedbackList)
    }
    
    catch(err){
        res.status(500).json(err)
    }
}

exports.updateTestimonyController=async(req,res)=>{
    console.log("inside updateTestimonyController");

    const {id}=req.params
    const status=req.query.status
    console.log(id,status);
    

    try{
        const existingFeed=await testimonials.findByIdAndUpdate({_id:id},{status},{new:true})
        console.log(existingFeed);
        
       
        res.staus(200).json(existingFeed)
    }
    
    catch(err){
        res.status(500).json(err)
    }
}

exports.getApprovedTestimonyController=async(req,res)=>{
    console.log("inside getTestimonyController");


    try{
        const feedbackList=await testimonials.find({status:"Approved"})
        
        res.status(200).json(feedbackList)
    }
    
    catch(err){
        res.status(500).json(err)
    }
}