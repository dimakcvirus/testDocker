const mongoose = require("mongoose");
const validator = require("validator");
const roles = require("../constants/roles");

const PostSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: false,
      validator: validator.isURL,
      message: "Image should be a valid url",
    },
    content: {
      type: String,
      default: roles.USER,
    },
    comments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Comment",
      },
    ],
  },
  { timestamps: true }
);
//timestamps - благодоря этому монгус будет добавлять каждому документу два поля createAt и updateAt где будут хранится даты создания и даты последнего  редактирования жтого документа

const Post = mongoose.model("Post", PostSchema);

module.exports = Post;
