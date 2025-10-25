const mongoose = require("mongoose");
const roles = require("../constants/roles");

const UserSchema = mongoose.Schema(
  {
    login: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: Number,
      default: roles.USER,
    },
  },
  { timestamps: true }
);
//timestamps - благодоря этому монгус будет добавлять каждому документу два поля createAt и updateAt где будут хранится даты создания и даты последнего  редактирования жтого документа

const User = mongoose.model("User", UserSchema);

module.exports = User;
