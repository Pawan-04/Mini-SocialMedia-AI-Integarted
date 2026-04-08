const postModel = require('../model/post.model.js')
const generateCaption = require("../services/ai.service.js")


const createPost = async function(req,res){
    const file = req.file
    console.log(file)

    const base64Image = new Buffer.from(file.buffer).toString('base64')
    const caption = await generateCaption(base64Image)
    
    res.json({"caption":caption})
}


module.exports = {createPost}