const recipes=require('../models/recipeModel')
const saveRecipes=require('../models/saveRecipeModel')
const downloadRecipes=require('../models/downloadRecipe')
const userDownloadRecipes=require('../models/userDownloadRecipe')
exports.getAllRecipeController=async(req,res)=>{
    console.log("inside getAllRecipeController");
    try{

        const allRecipe=await recipes.find()
        res.status(200).json(allRecipe)

    }
    catch(err){
        res.status(500).json(err)
    }
    
}
exports.getARecipeController=async(req,res)=>{
    console.log("inside getARecipeController");
    const {id}=req.params
    try{

        const RecipeDetails=await recipes.findById({_id:id})
        res.status(200).json(RecipeDetails)

    }
    catch(err){
        res.status(500).json(err)
    }
    
}
exports.getRelatedRecipeController=async(req,res)=>{
    console.log("inside getRelatedRecipeController");
    const cuisine=req.query.cuisine
    try{

        const RelatedRecipe=await recipes.find({cuisine})
        res.status(200).json(RelatedRecipe)

    }
    catch(err){
        res.status(500).json(err)
    }
    
}

exports.saveRecipeController=async(req,res)=>{
    console.log("inside saveRecipeController");
    const {id}=req.params
    const {name,image}=req.body
    const userId=req.userId
    try{

        const existingRecipe=await saveRecipes.findOne({recipeId:id,userId})
        if(existingRecipe){
            res.status(409).json("Recipe Already in your collection")
            
        }
        else{
            const newRecipe=new saveRecipes({recipeId:id,name,image,userId})
            await newRecipe.save()
            res.status(200).json(newRecipe)
        }


    }
    catch(err){
        res.status(500).json(err)
    }
    
}

exports.getSavedRecipeController=async(req,res)=>{
    console.log("inside getSavedRecipeController");
    const userId=req.userId
    try{

        const RecipeList=await saveRecipes.find({userId})
        res.status(200).json(RecipeList)

    }
    catch(err){
        res.status(500).json(err)
    }
    
}

exports.deleteSaveRecipeController=async(req,res)=>{
    console.log("inside deleteSaveRecipeController");
    const {id}=req.params
    try{

        const deletedRecipe=await saveRecipes.findByIdAndDelete({_id:id})
        res.status(200).json(deletedRecipe)

    }
    catch(err){
        res.status(500).json(err)
    }
    
}
exports.downloadRecipeController=async(req,res)=>{
    const {id}=req.params
    const {name,cuisine,image}=req.body
    const userId=req.userId
    console.log("inside downloadRecipeController");
    try{
        const existinguserdwnld=await userDownloadRecipes.findOne({recipeId:id,userId})
        const existingdwnld=await downloadRecipes.findOne({recipeId:id})

        if(!existinguserdwnld){

            const newUserDwnlod=new userDownloadRecipes({recipeId:id,recipeName:name,recipeImage:image,userId})
            await newUserDwnlod.save()

        }
        if(existingdwnld){

            existingdwnld.count++
            await existingdwnld.save()
            res.status(200).json(existingdwnld)


        }
        else{
            const newdwld=new downloadRecipes({recipeId:id,recipeName:name,recipeCuisine:cuisine,count:1})
            await newdwld.save()
            res.status(200).json(newdwld)
        }


    }
    catch(err){
        res.status(500).json(err)
    }
    
}
exports.getDownloadRecipeController=async(req,res)=>{
    console.log("inside getDownloadRecipeController");

    const userId=req.userId
    try{

        const dwnldList=await userDownloadRecipes.find({userId})
        res.status(200).json(dwnldList)

    }
    catch(err){
        res.status(500).json(err)
    }
    
}
exports.getDownloadRecipeController=async(req,res)=>{
    console.log("inside getDownloadRecipeController");
    
    try{

        const RecipeList=await downloadRecipes.find()
        res.status(200).json(RecipeList)

    }
    catch(err){
        res.status(500).json(err)
    }
    
}

exports.addRecipeController=async(req,res)=>{
    console.log("inside addRecipeController");
    const {name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType }=req.body
    try{

        const existingRecipe=await recipes.findOne({name})
        if(existingRecipe){
            res.status(409).json("Recipe Already in your collection")

        }
        else{
            const newRecipe=new recipes({name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType })
            console.log(newRecipe);
            
            await newRecipe.save()
             res.status(200).json(newRecipe)

        }

    }
    catch(err){
        res.status(500).json(err)
    }
    
}

exports.editRecipeController=async(req,res)=>{
    console.log("inside editRecipeController");
    const {name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType }=req.body
    const {id}=req.params
    try{

       const updatedRecipe=await recipes.findByIdAndUpdate({_id:id},{name, ingredients, instructions, prepTimeMinutes, cookTimeMinutes, servings, difficulty, cuisine, caloriesPerServing, image, mealType},{new:true})
       res.status(200).json(updatedRecipe)

    }
    catch(err){
        res.status(500).json(err)
    }
    
}

exports.deleteRecipeController=async(req,res)=>{
    console.log("inside deleteRecipeController");
    const {id}=req.params
    try{

        const removeRecipe=await recipes.findByIdAndDelete({_id:id})
        res.status(200).json(removeRecipe)

    }
    catch(err){
        res.status(500).json(err)
    }
    
}