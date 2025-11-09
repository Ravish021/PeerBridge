import Post from '../models/postModel.js'

export const getPost = async (req, res) => {
    try{
        const posts = await Post.find().sort({ createdAt: -1 }); // Fetch posts sorted by creation date (newest first)
        res.status(200).json({
            message: "Posts fetched successfully",
            success: true,
            error: false,
            data: posts
        })
    }catch(err){
        res.status(500).json({
            message: err.message || "Error in server side getPost controller",
            success: false,
            error: true
        });
    }
}