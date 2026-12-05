import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
    trim: true,
  },
  cover: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  tags:{
    type: String,
    required: true,
    minlength: 6,
    select: false,
    trim: true
  }
});


export default mongoose.model("Post" , postSchema)