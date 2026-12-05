import Post from "../models/Post.js";
import User from "../models/User.js";

class PostController{


    async getPost(req, res) {
        try {
          const phones = await Post.find();
          res.json(phones);
          console.log(phones);
        } catch (error) {
          console.log("Ошибка при получении постов: " + error);
        }
      }
    async getPost1(req, res) {
        try {
        const { id } = req.params
          const phones = await Post.findById(id);
          res.json(phones);
        } catch (error) {
          console.log("Ошибка при получении поста: " + error);
        }
      }

    async CreatePost(req, res){
        try {
            const { title, content, cover, tags} = req.body
            if (!title || !content || !cover || !tags) {
                return res.status(400).json({ message: "заполните все поля" });
            }
            const newPost = await Post.create({
                title,
                content,
                cover,
                tags,
             })
            
            
            
            
            
             res.status(200).json(newPost)
        } catch (error) {
            console.error("Ошибка при добавлении постов:", error);
            res.status(500).json({ message: "Ошибка при добавлении постов", error: error.message });
        }
    }
    async DeletePost(req, res){
        try {
            const { id } = req.params
            const post = Post.findByIdAndDelete(id)
            if (!post) {
                return res.status(404).send("такого поста нет")
            }

            

        } catch (error) {
            console.error("Ошибка при удалении постов:", error);
            res.status(500).json({ message: "Ошибка при удалении постов:", error: error.message });
        }
        
    }
    async PatchPost(req, res){
        try {
            const {id} = req.params
            const {title, content, cover, tags } = req.body
            
            const updatePost = await Post.findByIdAndUpdate(id , {title , content , cover, tags} )
            
            res.send("пост успешно обновлен")
        } catch (error) {
            console.error("Ошибка при изменении постов:", error);
            res.status(500).json({ message: "Ошибка при изменении товара", error: error.message });
        }
    }
}



export default new PostController()