const express=require('express')
const userController=require('../Controllers/userController')
const jwtMiddleware=require('../Middlewares/jwtMiddleware')
const testimonyController=require('../Controllers/testimonyController')
const recipeController=require('../Controllers/recipeController')

const router=express.Router()
// add testimony
router.post('/register',userController.registerController)

router.post('/login',userController.loginController)

router.post('/add-feedback',testimonyController.addTestimonyController)

router.get('/get-recipes',recipeController.getAllRecipeController)

router.get('/view-recipe/:id',jwtMiddleware,recipeController.getARecipeController)

router.get('/related-recipes',jwtMiddleware,recipeController.getRelatedRecipeController)

router.post('/save-recipes/:id',jwtMiddleware,recipeController.saveRecipeController)

router.get('/get-save-recipes',jwtMiddleware,recipeController.getSavedRecipeController)

router.delete('/delete-save-recipes/:id',jwtMiddleware,recipeController.deleteSaveRecipeController)

router.post('/download-recipes/:id',jwtMiddleware,recipeController.downloadRecipeController)

router.get('/get-download-recipes',jwtMiddleware,recipeController.getDownloadRecipeController)

router.put('/edit/user',jwtMiddleware,userController.updateUserController)

router.get('/all-user',jwtMiddleware,userController.getAlluserController)

router.get('/get-download-count',jwtMiddleware,recipeController.getDownloadRecipeController)

router.get('/get-testimonials',jwtMiddleware,testimonyController.getTestimonyController)

router.get('/update/feedback/:id',jwtMiddleware,testimonyController.updateTestimonyController)

router.get('/get-aprvd-testimonials',testimonyController.getApprovedTestimonyController)

router.post('/add-recipes',jwtMiddleware,recipeController.addRecipeController)

router.put('/edit-recipes/:id',jwtMiddleware,recipeController.editRecipeController)

router.delete('/delete-recipes/:id',jwtMiddleware,recipeController.deleteRecipeController)


module.exports=router