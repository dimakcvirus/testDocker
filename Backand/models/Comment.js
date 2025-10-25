const mongoose = require("mongoose");
const validator = require("validator");
const roles = require("../constants/roles");

const CommentSchema = mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },

    author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);
//timestamps - благодоря этому монгус будет добавлять каждому документу два поля createAt и updateAt где будут хранится даты создания и даты последнего  редактирования жтого документа
const Comment = mongoose.model("Comment", CommentSchema);
module.exports = Comment;
