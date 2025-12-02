const {UserInputError, AuthenticationError} = require('apollo-server');
const checkAuth = require('../../utils/checkAuth');
const Post = require('../../models/Post');

module.exports ={
    Mutation:{
        createComment : async(_, {postId, body},context)=>{
            const user =userCheckAuth (context);
if (body.trim() === ""){
    throw new UserInputError("Empty comment",{
        errors:{
            body:"Comment body must not be empty"
        }
    })
}

const post = await Post.findById(postId);
if (post){
    posts.comment.unshift({
        body, 
        username,
        createdAt: new Date().toISOString()
    })
    await post.save();
    return post;

}else throw new UserInputError("Post not found");
        },
        async deleteComment(_, {postId, commentId},context){
            const {username} = checkAuth(context);
            const post = await Post.findById(postId);
            if (post){
                const commentIndex = post.comments.findIndex(c => c.id === commentId)
                if (post.comments[commentsIndex].username === username){
                    post.comments.splice(commentIndex, 1);
                  await post.save();
                return post;  
                
                
            }else{ throw new AuthenticationError("Post not found");
            }
        }
         else {
            throw new UserInputError("Comment not found");
        }
    },
    
}
    };
